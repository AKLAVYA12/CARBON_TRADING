document.getElementById("connect").addEventListener("click", async () => {
    if (window.ethereum) {
        try {
            const accounts = await window.ethereum.request({
                method: "eth_requestAccounts",
            });
            const address = accounts[0];
            alert(` Connected to wallet: ${address}`);
        } catch (err) {
            console.error(err);
            alert("MetaMask connection failed");
        }
    } else {
        alert("MetaMask not detected. Please install it.");
    }
});
