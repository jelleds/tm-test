console.log("Script 1 loaded, version A");
const banner1 = document.createElement("div");
banner1.textContent = "Script 1 is running (version B)";
banner1.style.cssText = "position:fixed;top:0;left:0;background:#4caf50;color:#fff;padding:6px 10px;z-index:99999;font:14px sans-serif;";
document.body.appendChild(banner1);
