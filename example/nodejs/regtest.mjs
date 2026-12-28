// Small helpers for a local Bitcoin Core node in regtest mode, where you mine
// your own blocks and the coins are worthless. Start one with:
//
//   bitcoind -regtest -daemonwait -fallbackfee=0.0001 -rpcuser=demo -rpcpassword=demo

const NODE = process.env.BITCOIN_RPC ?? "http://127.0.0.1:18443";
const LOGIN = process.env.BITCOIN_RPC_LOGIN ?? "demo:demo";
const WALLET = "bithoven-demo";

export async function rpc(method, ...params) {
  const response = await fetch(`${NODE}/wallet/${WALLET}`, {
    method: "POST",
    headers: { authorization: "Basic " + Buffer.from(LOGIN).toString("base64") },
    body: JSON.stringify({ method, params }),
  });
  if (response.status === 401) throw new Error("wrong user or password for the node");
  const { result, error } = await response.json();
  if (error) throw new Error(`${method}: ${error.message}`);
  return result;
}

/** Makes sure the node has a wallet with coins to spend. */
export async function prepareWallet() {
  if (!(await rpc("listwallets")).includes(WALLET)) {
    const { wallets } = await rpc("listwalletdir");
    const exists = wallets.some(({ name }) => name === WALLET);
    await rpc(exists ? "loadwallet" : "createwallet", WALLET);
  }
  if ((await rpc("getbalance")) < 1) await mine(101);
}

export async function mine(blocks) {
  await rpc("generatetoaddress", blocks, await rpc("getnewaddress"));
}

/** Sends coins to `address`, confirms them, and returns the new output. */
export async function deposit(address, sats) {
  const txid = await rpc("sendtoaddress", address, sats / 1e8);
  await mine(1);
  const { decoded } = await rpc("gettransaction", txid, true, true);
  const vout = decoded.vout.findIndex((o) => o.scriptPubKey.address === address);
  return { txid, vout, value: BigInt(sats) };
}

/** Asks the node whether it would relay a transaction. Returns "ok" or the reason. */
export async function check(hex) {
  const [answer] = await rpc("testmempoolaccept", [hex]);
  return answer.allowed ? "ok" : answer["reject-reason"];
}
