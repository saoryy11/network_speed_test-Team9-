<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Network Speed Test</title>

    <link rel="stylesheet" href="style.css">
</head>

<body>

    <div class="container">

        <h1>Network Speed Test</h1>

        <p>Download Speed:
            <span id="download">--</span>
        </p>

        <p>Upload Speed:
            <span id="upload">--</span>
        </p>

        <p>Ping:
            <span id="ping">--</span>
        </p>

        <p>Status:
            <span id="status">--</span>
        </p>

        <button onclick="startTest()">
            Start Test
        </button>

    </div>

    <script src="script.js"></script>

</body>

</html>