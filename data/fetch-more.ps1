# Comprehensive Telegram Gifts data extraction

# Step 1: Get more NFT data - multiple pages
Write-Host "=== Fetching more Vice Creams NFTs (pages 1-3) ==="
for ($i = 0; $i -lt 3; $i++) {
    $offset = $i * 50
    $url = "https://tonapi.io/v2/nfts/collections/0:dcd3c631cd95ad94a028852c9b35cde45c09003cfb47721fa363f13a28c4376f/items?limit=50&offset=$offset"
    try {
        $data = Invoke-RestMethod -Uri $url -Method Get -TimeoutSec 30
        $data | ConvertTo-Json -Depth 10 | Set-Content "D:\Projects\getgems-clone\data\real-gift-nfts-page$($i+1).json" -Encoding UTF8
        Write-Host "  Page $($i+1) saved: $($data.nft_items.Count) items"
    } catch {
        Write-Host "  Page $($i+1) error: $_"
    }
}

# Step 2: Fetch a specific NFT by address to get full metadata
Write-Host "=== Fetching individual NFT metadata ==="
$nftUrls = @(
    "https://tonapi.io/v2/nfts/0:ad66c6bfcb1c7a9c3c6cd3b4507cee0651801b8daf9945a3c50e369adeaf4bcf",
    "https://tonapi.io/v2/nfts/0:8dbf3403cf1ca695632616d54c39305c65083353d1842dabf718ec14c1dd5a75"
)
foreach ($url in $nftUrls) {
    try {
        $data = Invoke-RestMethod -Uri $url -Method Get -TimeoutSec 30
        $addr = $url -replace ".*/",""
        $data | ConvertTo-Json -Depth 10 | Set-Content "D:\Projects\getgems-clone\data\nft-detail-$addr.json" -Encoding UTF8
        Write-Host "  NFT detail saved: $addr"
    } catch {
        Write-Host "  Error: $_"
    }
}

# Step 3: Try getgems API for collection
Write-Host "=== Fetching getgems API data ==="
try {
    $data = Invoke-RestMethod -Uri "https://api.getgems.io/graphql?collection=EQDc08YxzZWtlKAohSybNc3kXAkAPPtHch-jY_E6KMQ3b1mn" -Method Get -TimeoutSec 30
    $data | ConvertTo-Json -Depth 10 | Set-Content "D:\Projects\getgems-clone\data\getgems-api.json" -Encoding UTF8
    Write-Host "  getgems API saved"
} catch {
    Write-Host "  Error: $_"
}

# Step 4: Try to verify image URLs work
Write-Host "=== Verifying image URLs ==="
$imageUrls = @(
    "https://nft.fragment.com/collection/vicecream.webp",
    "https://nft.fragment.com/gift/vicecream-219043.webp",
    "https://cache.tonapi.io/imgproxy/CAPnQp2ctX905dBN6Mir0zfT7NzoVD2Oe0SAbFF2GfU/rs:fill:500:500:1/g:no/aHR0cHM6Ly9uZnQuZnJhZ21lbnQuY29tL2NvbGxlY3Rpb24vdmljZWNyZWFtLndlYnA.webp",
    "https://s.getgems.io/nft/c/695ac26a77cdca038feee35b/avatar/1695277.png"
)
$workingImages = @()
foreach ($imgUrl in $imageUrls) {
    try {
        $resp = Invoke-WebRequest -Uri $imgUrl -Method Head -TimeoutSec 10 -UseBasicParsing
        $status = [int]$resp.StatusCode
        $contentType = $resp.Headers["Content-Type"]
        $workingImages += @{url = $imgUrl; status = $status; contentType = $contentType}
        Write-Host "  $status $imgUrl"
    } catch {
        Write-Host "  FAILED $imgUrl"
    }
}
$workingImages | ConvertTo-Json -Depth 5 | Set-Content "D:\Projects\getgems-clone\data\real-images.json" -Encoding UTF8

# Step 5: Try to get more collections from tonapi
Write-Host "=== Fetching more collections (Telegram Gifts related) ==="
$keywords = @("Cream", "Cake", "Candle", "Gift", "Ring", "Rose", "Heart", "Star", "Bear", "Candy", "Cookie", "Egg", "Flame", "Flower", "Gem", "Hat", "Lamp", "Moon", "Snake", "Snow", "Star", "Sword")
try {
    for ($i = 0; $i -lt 5; $i++) {
        $offset = $i * 100
        $url = "https://tonapi.io/v2/nfts/collections?limit=100&offset=$offset"
        $data = Invoke-RestMethod -Uri $url -Method Get -TimeoutSec 30
        $data | ConvertTo-Json -Depth 10 | Set-Content "D:\Projects\getgems-clone\data\all-collections-page$($i+1).json" -Encoding UTF8
        Write-Host "  Page $($i+1): $($data.nft_collections.Count) collections"
    }
} catch {
    Write-Host "  Error: $_"
}

Write-Host "=== Data extraction complete ==="
