### init

npm init -y

npm install --save-dev hardhat

npx hardhat init

npx hardhat compile

npx hardhat test

### deploy

1. start local node

```shell
   npx hardhat node
```

2. deploy

```shell
npx hardhat ignition deploy ./ignition/modules/Inbox.js --network localhost
```
