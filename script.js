async function startTest() {

    // Check connection status
    if (navigator.onLine) {
        document.getElementById("status").textContent =
            "Connected";
    } else {
        document.getElementById("status").textContent =
            "Disconnected";
        return;
    }

    // Start timer for ping
    const start = performance.now();

    await fetch("api/ping.php");

    const end = performance.now();

    const ping = end - start;

    document.getElementById("ping").textContent =
        ping.toFixed(2) + " ms";

    // Run download test
    await testDownloadSpeed();
}

async function testDownloadSpeed() {
    const fileUrl = "api/test-file.bin";
    const fileSizeInBytes = 5 * 1024 * 1024; // 5MB file
    const fileSizeInBits = fileSizeInBytes * 8;

    const start = performance.now();

    await fetch(fileUrl + "?nocache=" + Math.random());

    const end = performance.now();

    const durationInSeconds = (end - start) / 1000;

    const speedMbps = (fileSizeInBits / durationInSeconds) / 1_000_000;

    document.getElementById("download").textContent =
        speedMbps.toFixed(2) + " Mbps";
}