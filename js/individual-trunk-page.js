import { address } from './contract.js';
import { web3, showResult } from './common.js';

async function fetchTrunk() {
  var queryDict = {};
  location.search.substr(1).split("&").forEach(function(item) {
    queryDict[item.split("=")[0]] = item.split("=")[1]
  });

  var token = queryDict.token;
  if (token != undefined) {
    // Whole numbers only. No upper limit: a new trunk's link carries its seed, which can be far above 23500.
    token = Number(token);
    if (!Number.isSafeInteger(token) || token < 1) {
      document.querySelector('#individual-trunk-number').textContent = "TRUNK NOT FOUND";
      return;
    }
  }

  let url = `https://service.cryptotrunks.co/token/${token}`
  let result = await (await fetch(url)).json();

  let accounts = await web3.eth.getAccounts();
  let wallet = ethereum.selectedAddress || accounts[0];

  var number = result.number;
  if (result.error == undefined) {
    var title = "YOUR TRUNK";
    if (number != undefined) {
      title = `TRUNK #${result.number}`;
    } else {
      number = token;
    }
    document.querySelector('#individual-trunk-number').textContent = title;
    showResult(document.querySelector('#individual-trunk-info'), result);
    document.querySelector('#individual-trunk-image').src = result.image;
    document.querySelector('#opensea-link').href = `https://opensea.io/accounts/${wallet}/cryptotrunks`;
  } else {
    document.querySelector('#individual-trunk-number').textContent = "TRUNK NOT FOUND";
  }
}

document.onload = fetchTrunk()
