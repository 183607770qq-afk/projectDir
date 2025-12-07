const hre = require("hardhat")
const { expect } = require("chai");
describe("MyToken Test", async () => {
    const { ethers } = hre;


    const initialSupply = 1000;
    let MyTokenContract;
    let account1,account2;
    beforeEach(async () => {
        // console.log("等待2s");
        // await new Promise((resolve) => {
        //          setTimeout(() =>{
        //     resolve(1)
        // },2000);

        // }) 
        [account1,account2] = await ethers.getSigners()
        console.log(account1,account2,"======account=====");
        
        const MyToken = await ethers.getContractFactory("MyToken");
        MyTokenContract = await MyToken.connect(account2).deploy(initialSupply);
        // MyTokenContract = await MyToken.deploy()
        await MyTokenContract.waitForDeployment()
        const constractAddress = await MyTokenContract.getAddress()
        expect(constractAddress).to.length.greaterThan(0)
        console.log(constractAddress, "===constractAddress====");



        // console.log("开始运行测试用例");

    })

    it("验证下的合约 name、symbol、decimals", async() => {
            const name = await MyTokenContract.name();
            const symbol = await MyTokenContract.symbol();
            const decimals = await MyTokenContract.decimals();
            expect(name).to.equal("MyToken");
            expect(symbol).to.equal("MTK");
            console.log(decimals);


    })
    it("test2", async() => {
        // console.log("我是 test2");
        // const balanceOfAccount = await MyTokenContract.balanceOf(account1)
        // expect(balanceOfAccount).to.equal(initialSupply);

       const resp = await MyTokenContract.transfer(account1,initialSupply/2)
       console.log(resp);
       const balanceOfAccount2 = await MyTokenContract.balanceOf(account2)
       expect(balanceOfAccount2).to.equal(initialSupply/2);
    })
})