let queue = [];
let isPrinting = false;
let interval;

const queueDiv = document.getElementById("queue");
const logDiv = document.getElementById("log");
const printerStatus = document.getElementById("printerStatus");

document.getElementById("addDoc").addEventListener("click", () => {
  const docName = "Dokumen_" + (queue.length + 1);
  queue.push(docName);
  updateQueue();
  log(`📄 ${docName} ditambahkan ke antrian.`);
});

document.getElementById("start").addEventListener("click", () => {
  if (!isPrinting && queue.length > 0) {
    isPrinting = true;
    log("🖨️ Printer mulai mencetak...");
    printNext();
  }
});

document.getElementById("pause").addEventListener("click", () => {
  clearInterval(interval);
  isPrinting = false;
  printerStatus.textContent = "Paused";
  log("⏸️ Printer dijeda.");
});

document.getElementById("reset").addEventListener("click", () => {
  clearInterval(interval);
  queue = [];
  isPrinting = false;
  printerStatus.textContent = "Idle";
  queueDiv.innerHTML = "";
  logDiv.innerHTML = "";
  log("🔄 Sistem direset.");
});

function printNext() {
  if (queue.length === 0) {
    printerStatus.textContent = "Idle";
    log("✅ Semua dokumen telah dicetak.");
    isPrinting = false;
    return;
  }

  const currentDoc = queue.shift();
  updateQueue();
  printerStatus.textContent = "Busy";
  log(`🖨️ Sedang mencetak ${currentDoc}...`);

  const tempDiv = document.createElement("div");
  tempDiv.textContent = currentDoc;
  tempDiv.classList.add("printing");
  queueDiv.prepend(tempDiv);

  interval = setTimeout(() => {
    log(`✅ ${currentDoc} selesai dicetak.`);
    tempDiv.remove();
    printNext();
  }, 2000);
}

function updateQueue() {
  queueDiv.innerHTML = "";
  queue.forEach((doc) => {
    const div = document.createElement("div");
    div.textContent = doc;
    queueDiv.appendChild(div);
  });
}

function log(message) {
  const time = new Date().toLocaleTimeString();
  const p = document.createElement("p");
  p.textContent = `[${time}] ${message}`;
  logDiv.appendChild(p);
  logDiv.scrollTop = logDiv.scrollHeight;
}
