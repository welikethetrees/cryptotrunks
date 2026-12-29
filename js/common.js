import { abi, address } from './contract.js';
import { reforestation_abi, reforestation_address } from './reforestation.js';

export let web3 = new Web3(ethereum);
export let contract = new web3.eth.Contract(abi, address);
export let reforestation = new web3.eth.Contract(reforestation_abi, reforestation_address);

const isMetaMaskConnected = async () => {
    let accounts = await web3.eth.getAccounts();
    return accounts.length > 0;
}

export async function updateMetaMaskStatus() {
  isMetaMaskConnected().then((connected) => {
    let button = document.querySelector('#connect-text');
    if (connected) {
        button.innerHTML = "METAMASK CONNECTED";
    }
  });
}

export async function connectMetaMask() {
  if (await isMetaMaskConnected() == false) {
    await ethereum.enable();
    await updateMetaMaskStatus();
    location.reload();
  }
}

function trunkKind(result) {
  if (result.number <= 1500) {
    return "Genesis";
  } else if (result.number >= 14149 && result.number <= 21000 && result.number != 20750 && result.number != 20999) {
    return "Deforestation";
  } else {
    return "Generative";
  }
}

// The same description as formattedResult, written into the element as text.
export function showResult(element, result) {
  let kind = trunkKind(result);
  let label = document.createElement('strong');
  label.textContent = `[${kind}]`;

  var lines = [];
  if (kind == "Generative") {
    let elements = result.elements.map(element => `+ ${element}`);
    lines = ["", result.tree, "", result.backgrounds.join(", "), "", ...elements, "", ""];
  } else {
    label.className = "green";
  }

  element.replaceChildren(label);
  lines.forEach(line => element.append(document.createElement('br'), line));
}

export function formattedResult(result) {
  let kind = trunkKind(result);
  if (kind != "Generative") {
    return `<strong class="green">[${kind}]</strong>`;
  } else {
    var formatted = ""
    result.elements.forEach(element => formatted = formatted.concat(`+ ${element}<br>`));
    return `<strong>[Generative]</strong><br><br>${result.tree}<br><br>${result.backgrounds.join(", ")}<br><br>${formatted}<br>`;
  }
}

document.onload = updateMetaMaskStatus();
document.querySelector('#connect').addEventListener('click', connectMetaMask);
