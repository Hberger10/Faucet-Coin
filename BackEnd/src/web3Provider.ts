import {Web3} from 'web3';
import * as dotenv from 'dotenv';
dotenv.config()
import ABI from "./ABI.json" with { type: "json" };

const web3 = new Web3(`${process.env.NODE_URL}`);


const account = web3.eth.accounts.privateKeyToAccount('0x' + process.env.SECRET);
web3.eth.accounts.wallet.add(account);

export async function mintAndTransfer(to: string) : Promise<string> {
    const contract = new web3.eth.Contract(ABI, `${process.env.ADDRESS_CONTRACT}`, {
        from: `${process.env.WALLET}`
    });

    const tx = await (contract.methods as any).mint(to).send();

    return tx.transactionHash;
}