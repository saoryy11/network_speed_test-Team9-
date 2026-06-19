<?php

$sizeInBytes = 5 * 1024 * 1024; // 5MB

$file = fopen("test-file.bin", "wb");

fwrite($file, random_bytes($sizeInBytes));

fclose($file);

echo "Test file created!";

?>