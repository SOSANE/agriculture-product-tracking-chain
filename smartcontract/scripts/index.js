import { network } from "hardhat";

async function main () {
    const { ethers } = await network.create();
    const accounts = (await ethers.getSigners()).map(signer => signer.address);
    console.log(accounts);
}

main()
    .then(() => process.exit(0))
    .catch(error => {
        console.error(error);
        process.exit(1);
    });