# Function to fetch and save data
function Fetch-Url {
    param($url, $outFile)
    try {
        $data = Invoke-RestMethod -Uri $url -Method Get -TimeoutSec 30
        $data | ConvertTo-Json -Depth 10 | Set-Content -Path $outFile -Encoding UTF8
        Write-Host "Saved: $outFile"
        return $data
    } catch {
        Write-Host "ERROR fetching $url : $_"
        return $null
    }
}

# 1. Get the gifts collection metadata
Write-Host "=== Fetching Vice Creams Collection ==="
$colUrl = "https://tonapi.io/v2/nfts/collections/0:dcd3c631cd95ad94a028852c9b35cde45c09003cfb47721fa363f13a28c4376f"
$col = Fetch-Url $colUrl "D:\Projects\getgems-clone\data\real-gifts-collection.json"

# 2. Get NFT items (first 50)
Write-Host "=== Fetching Vice Creams NFTs ==="
$itemsUrl = "https://tonapi.io/v2/nfts/collections/0:dcd3c631cd95ad94a028852c9b35cde45c09003cfb47721fa363f13a28c4376f/items?limit=50&offset=0"
$items = Fetch-Url $itemsUrl "D:\Projects\getgems-clone\data\real-gift-nfts.json"

# 3. Try to find more Telegram Gifts collections
Write-Host "=== Fetching all collections to find Telegram Gifts ==="
$allColsUrl = "https://tonapi.io/v2/nfts/collections?limit=100&offset=0"
$allCols = Fetch-Url $allColsUrl "D:\Projects\getgems-clone\data\real-all-collections.json"

# 4. Try to get fragment.com gift metadata directly
Write-Host "=== Fetching Fragment gift collection metadata ==="
$fragColUrl = "https://nft.fragment.com/collection/vicecream.json"
$fragCol = Fetch-Url $fragColUrl "D:\Projects\getgems-clone\data\fragment-collection-metadata.json"

# 5. Get first NFT metadata from fragment
Write-Host "=== Fetching Fragment gift NFT metadata ==="
$fragNftUrl = "https://nft.fragment.com/gift/vicecream-219043.json"
$fragNft = Fetch-Url $fragNftUrl "D:\Projects\getgems-clone\data\fragment-nft-metadata.json"

# 6. Try fetching lottie JSON
Write-Host "=== Fetching Lottie animation ==="
$lottieUrl = "https://nft.fragment.com/gift/vicecream-219043.lottie.json"
$lottie = Fetch-Url $lottieUrl "D:\Projects\getgems-clone\data\real-lottie.json"

Write-Host "=== Done fetching ==="
