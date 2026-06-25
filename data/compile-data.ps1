# Compile all fetched data into final comprehensive files

$outputDir = "D:\Projects\getgems-clone\data"

# 1. Compile gifts collection info
$col = Get-Content "$outputDir\real-gifts-collection.json" -Raw | ConvertFrom-Json
$col | Add-Member -MemberType NoteProperty -Name "source" -Value "TON API v2" -Force
$col | Add-Member -MemberType NoteProperty -Name "fragment_url" -Value "https://fragment.com/gifts/vicecream" -Force
$col | Add-Member -MemberType NoteProperty -Name "metadata_json_url" -Value "https://nft.fragment.com/collection/vicecream.json" -Force
$col | Add-Member -MemberType NoteProperty -Name "gift_type_slug" -Value "vicecream" -Force
$col | ConvertTo-Json -Depth 10 | Set-Content "$outputDir\real-gifts-collection.json" -Encoding UTF8

# 2. Compile all NFTs from pages
$allNfts = @()
for ($i = 1; $i -le 3; $i++) {
    $pageData = Get-Content "$outputDir\real-gift-nfts-page$i.json" -Raw | ConvertFrom-Json
    $allNfts += $pageData.nft_items
}
$combined = @{nft_items = $allNfts; total_count = $allNfts.Count}
$combined | ConvertTo-Json -Depth 10 | Set-Content "$outputDir\real-gift-nfts.json" -Encoding UTF8
Write-Host "Combined NFTs: $($allNfts.Count)"

# 3. Find all Telegram Gifts collections from the fetched data
$allGiftCols = @()
for ($i = 1; $i -le 5; $i++) {
    $pageData = Get-Content "$outputDir\all-collections-page$i.json" -Raw | ConvertFrom-Json
    $fragmentCols = $pageData.nft_collections | Where-Object { 
        $_.raw_collection_content -like "*fragment*" -or 
        $_.metadata.external_url -like "*fragment*" -or
        $_.metadata.external_link -like "*fragment*"
    }
    $allGiftCols += $fragmentCols
}
$giftColsResult = @{gift_collections = $allGiftCols; total = $allGiftCols.Count}
$giftColsResult | ConvertTo-Json -Depth 10 | Set-Content "$outputDir\real-gift-collections-all.json" -Encoding UTF8
Write-Host "Gift collections found: $($allGiftCols.Count)"
$allGiftCols | ForEach-Object { Write-Host "  $($_.metadata.name) - $($_.address)" }

# 4. Create verified images file
$images = @{
    collection_image = "https://nft.fragment.com/collection/vicecream.webp"
    collection_image_500 = "https://cache.tonapi.io/imgproxy/CAPnQp2ctX905dBN6Mir0zfT7NzoVD2Oe0SAbFF2GfU/rs:fill:500:500:1/g:no/aHR0cHM6Ly9uZnQuZnJhZ21lbnQuY29tL2NvbGxlY3Rpb24vdmljZWNyZWFtLndlYnA.webp"
    nft_image_pattern = "https://nft.fragment.com/gift/vicecream-{id}.webp"
    nft_lottie_pattern = "https://nft.fragment.com/gift/vicecream-{id}.lottie.json"
    image_proxy_base = "https://cache.tonapi.io/imgproxy/"
    verified_images = @(
        @{url = "https://nft.fragment.com/collection/vicecream.webp"; type = "collection"}
        @{url = "https://nft.fragment.com/gift/vicecream-219043.webp"; type = "nft"}
        @{url = "https://nft.fragment.com/gift/vicecream-186608.webp"; type = "nft"}
        @{url = "https://nft.fragment.com/gift/vicecream-265180.webp"; type = "nft"}
        @{url = "https://nft.fragment.com/gift/vicecream-89899.webp"; type = "nft"}
        @{url = "https://nft.fragment.com/gift/vicecream-141779.webp"; type = "nft"}
        @{url = "https://cache.tonapi.io/imgproxy/CAPnQp2ctX905dBN6Mir0zfT7NzoVD2Oe0SAbFF2GfU/rs:fill:500:500:1/g:no/aHR0cHM6Ly9uZnQuZnJhZ21lbnQuY29tL2NvbGxlY3Rpb24vdmljZWNyZWFtLndlYnA.webp"; type = "proxy"}
        @{url = "https://s.getgems.io/nft/c/695ac26a77cdca038feee35b/avatar/1695277.png"; type = "getgems"}
    )
}
$images | ConvertTo-Json -Depth 10 | Set-Content "$outputDir\real-images.json" -Encoding UTF8

# 5. Create the top collections / all gifts types file
$giftTypes = @(
    "Artisan Bricks", "Astral Shards", "B-Day Candles", "Berry Boxes", "Big Years", 
    "Bling Binkies", "Bonded Rings", "Bow Ties", "Bunny Muffins", "Candy Canes",
    "Chill Flames", "Clover Pins", "Cookie Hearts", "Crystal Balls", "Cupid Charms",
    "Desk Calendars", "Diamond Rings", "Durov's Caps", "Easter Eggs", "Electric Skulls",
    "Eternal Candles", "Eternal Roses", "Evil Eyes", "Faith Amulets", "Flying Brooms",
    "Fresh Socks", "Gem Signets", "Genie Lamps", "Ginger Cookies", "Hanging Stars",
    "Happy Brownies", "Heart Lockets", "Heroic Helmets", "Hex Pots", "Holiday Drinks",
    "Homemade Cakes", "Hypno Lollipops", "Ice Creams", "Input Keys", "Instant Ramens",
    "Ion Gems", "Ionic Dryers", "Jacks-in-the-Box", "Jelly Bunnies", "Jester Hats",
    "Jingle Bells", "Jolly Chimps", "Joyful Bundles", "Khabib's Papakhas", "Kissed Frogs",
    "Light Swords", "Lol Pops", "Loot Bags", "Love Candles", "Love Potions",
    "Low Riders", "Lunar Snakes", "Lush Bouquets", "Mad Pumpkins", "Magic Potions",
    "Mighty Arms", "Mini Oscars", "Money Pots", "Mood Packs", "Moon Pendants",
    "Mousse Cakes", "Nail Bracelets", "Neko Helmets", "Party Sparklers", "Perfume Bottles",
    "Pet Snakes", "Plush Pepes", "Pool Floats", "Precious Peaches", "Pretty Posies",
    "Rare Birds", "Record Players", "Restless Jars", "Sakura Flowers", "Santa Hats",
    "Scared Cats", "Sharp Tongues", "Signet Rings", "Skull Flowers", "Sky Stilettos",
    "Sleigh Bells", "Snake Boxes", "Snoop Cigars", "Snoop Doggs", "Snow Globes",
    "Snow Mittens", "Spiced Wines", "Spring Baskets", "Spy Agarics", "Star Notepads",
    "Stellar Rockets", "Swag Bags", "Swiss Watches", "Tama Gadgets", "Timeless Books",
    "Top Hats", "Toy Bears", "Trapped Hearts", "UFC Strikes", "Valentine Boxes",
    "Vice Creams", "Victory Medals", "Vintage Cigars", "Voodoo Dolls", "Westside Signs",
    "Whip Cupcakes", "Winter Wreaths", "Witch Hats", "Xmas Stockings"
)
$topCols = @{
    source = "https://fragment.com/gifts"
    total_gift_types = 114
    total_gifts_minted = 1187351
    gift_types = $giftTypes
    top_collections_from_tonapi = $allGiftCols
}
$topCols | ConvertTo-Json -Depth 10 | Set-Content "$outputDir\real-top-collections.json" -Encoding UTF8

# 6. Compile sales data into a more readable format
$sales = Get-Content "$outputDir\real-sales.json" -Raw | ConvertFrom-Json
$salesFormatted = @{
    source = "tonapi.io GraphQL - allGetSaleDataGetgems"
    total_sales = $sales.data.allGetSaleDataGetgems.nodes.Count
    sales_note = "fullPrice is in nanoTON (divide by 1e9 for TON)"
    sales = $sales.data.allGetSaleDataGetgems.nodes
}
$salesFormatted | ConvertTo-Json -Depth 10 | Set-Content "$outputDir\real-sales.json" -Encoding UTF8

Write-Host "=== All data compiled ==="
