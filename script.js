// ===================================================
// ตัวแปรหลัก
// ===================================================

const gameLink = document.getElementById("gameLink");
const canvas = document.getElementById("canvasImage");

// ปิดโหมดหน้าขาวไว้ก่อน เพื่อรอแก้สูตรใหม่ภายหลัง
document.querySelectorAll('#commissionMode option[value="lossWhite"]').forEach(function (option) {
    option.remove();
});

["lossWhiteTool", "dateControlsLossWhite"].forEach(function (elementId) {
    document.getElementById(elementId)?.remove();
});

let ctx = null;

if (canvas) {
    ctx = canvas.getContext("2d");
}

let currentImage = "images/default.jpg";

const bonusTimeGrid = document.getElementById("bonusTimeGrid");
const bonusPosterGrid = document.getElementById("bonusPosterGrid");
const bonusPosterDate = document.getElementById("bonusPosterDate");
let currentBonusPosterGames = [];
let bonusPosterMidnightTimer = null;
const bonusBackgroundImages = [1, 2, 3, 4].map(function (number) {
    return "images/" + encodeURIComponent("พื้นหลัง" + number + ".jpg");
});
let currentBonusBackgroundImage = bonusBackgroundImages[0];

const pgImageFiles = [
    "Alchemy Gold.jpg", "Alibaba's Cave of Fortune.jpg", "Anubis Wrath.jpg", "Asgardian Rising.jpg", "Bakery Bonanza.jpg", "Bali Vacation.png", "Battleground Royale.jpg", "Bikini Paradise.png", "Buffalo Win.png", "Butterfly Blossom.jpg", "CaiShen Wins.png", "Candy Bonanza.jpg", "Candy Burst.jpg", "Captain's Bounty.jpg", "Cash Mania.jpg", "Chicky Run.jpg", "Chocolate Deluxe.jpg", "Circus Delight.jpg", "Cocktail Nights.jpg", "Cruise Royale.jpg", "Crypto Gold.jpg", "Dead Man's Riches.jpg", "Destiny of Sun & Moon.jpg", "Diner Delights.png", "Diner Frenzy Spins.jpg", "Doomsday Rampage.jpg", "Double Fortune.png", "Dragon Hatch.jpg", "Dragon Hatch2.png", "Dragon Legend.png", "Dragon Tiger Luck.png", "Dragon's Treasure Quest.jpg", "Dreams of Macau.png", "Egypt's Book of Mystery.png", "Emoji Riches.jpg", "Emperor's Favour.png", "Farmstead Fortune.jpg", "Flirting Scholar.png", "Forbidden Alchemy.jpg", "Forge of Wealth.png", "Fortune Dragon.jpg", "Fortune Gods.png", "Fortune Horse.jpg", "Fortune Mouse.jpg", "Fortune Ox.png", "Fortune Rabbit.jpg", "Fortune Snake.jpg", "Fortune Tiger.jpg", "Fruity Candy.jpg", "Funky Fortunez.jpg", "Futebol Fever.jpg", "Galactic Gems.png", "Galaxy Miner.png", "Ganesha Fortune.png", "Ganesha Gold.png", "Garuda Gems.jpg", "Geisha's Revenge.jpg", "Gem Saviour Conquest.png", "Gem Saviour Sword.png", "Gem Saviour.jpg", "Gemstones Gold.jpg", "Genie's 3 Wishes.png", "Gladiator's Glory.jpg", "Graffiti Rush.jpg", "Grimms' Bounty Hansel & Gretel.jpg", "Guardians of Ice & Fire.jpg", "Hawaiian Tiki.png", "Heist Stakes.png", "Hip Hop Panda.png", "Honey Trap of Diao Chan.jpg", "Hotpot.png", "Incan Wonders.jpg", "Inferno Mayhem.jpg", "Jack Frost's Winter.jpg", "Jack the Giant Hunter.jpg", "Jewels of Prosperity.jpg", "Journey to the Wealth.jpg", "Jungle Delight.png", "Jurassic Kingdom.png", "Knockout Riches.png", "Kraken Gold Rush.jpg", "Legend of Hou Yi.png", "Legend of Perseus.jpg", "Legendary Monkey King.jpg", "Leprechaun Riches.jpg", "Lucky Clover Lady.png", "Lucky Neko.jpg", "Lucky Piggy.jpg", "Mafia Mayhem.png", "Mahjong Ways 2.jpg", "Mahjong Ways.jpg", "Majestic Empire.png", "Majestic Treasures.jpg", "Mask Carnival.jpg", "Mayan Destiny.png", "Medusa 1 The Curse of Athena.png", "Medusa 2 The Quest of Perseus.png", "Mermaid Riches.jpg", "Midas Fortune.jpg", "Mighty Mania.png", "Monkeys Wild Party.png", "Mr. Hallow-Win.png", "Mr. Treasure's Fortune.jpg", "Muay Thai Champion.png", "Museum Mystery.jpg", "Mystic Potion.jpg", "Mystical Spirits.jpg", "Mythical Guardians.jpg", "Ninja Raccoon Frenzy.png", "Ninja vs Samurai.png", "Oishi Delights.jpg", "Opera Dynasty.png", "Oriental Prosperity.jpg", "Perfect Strike.jpg", "Pharaoh Royals.jpg", "Phoenix Rises.png", "Piggy Gold.png", "Pinata Wins.png", "Plushie Frenzy.png", "Poker Kingdom Win.jpg", "Prosperity Fortune Tree.jpg", "Prosperity Lion.png", "Queen of Bounty.jpg", "Raider Jane's Crypt of Fortune.png", "Rave Party Fever.png", "Reel Love.jpg", "Reel Royale Showdown.png", "Rio Fantasia.jpg", "Rise of Apollo.jpg", "Rooster Rumble.jpg", "Safari Wilds.png", "Santa's Gift Rush.png", "Secrets of Cleopatra.png", "Shaolin Soccer.png", "Shark Bounty.jpg", "Skylight Wonders.png", "Songkran Splash.jpg", "Speed Winner.jpg", "Spirited Wonders.jpg", "Super Golf Drive.jpg", "Super Wildrix.jpg", "Supermarket Spree.jpg", "Symbols Of Egypt.png", "Thai River Wonders.png", "The Great Icescape.png", "The Queen's Banquet.jpg", "Three Crazy Piggies.jpg", "Tornado Rampage.jpg", "Totem Wonders.jpg", "Treasures of Aztec.jpg", "Tree of Fortune.png", "Tsar Treasures.jpg", "Ultimate Striker.jpg", "Vampire's Charm.jpg", "Ways of the Qilin.png", "Werewolf's Hunt.jpg", "Wild Ape #3258.jpg", "Wild Bandito.jpg", "Wild Bounty Showdown.jpg", "Wild Coaster.jpg", "Wild Fireworks.png", "Wild Heist Cashout.jpg", "Win Win Fish Prawn Crab.jpg", "Win Win Won.png", "Wings of Iguazu.jpg", "Yakuza Honor.jpg", "Zombie Blasters.jpg", "Zombie Outbreak.jpg"
];

const pgGameNames = pgImageFiles.map(function (fileName) {
    return fileName.replace(/\.[^.]+$/, "");
});

const gameImageMap = {
    "Mahjong Ways": "images/bonus-pg/mahjong-ways.svg",
    "Lucky Neko": "images/bonus-pg/lucky-neko.svg",
    "Treasure of Aztec": "images/bonus-pg/treasure-of-aztec.svg",
    "Wild Bandito": "images/bonus-pg/wild-bandito.svg",
    "Forge of Olympus": "images/bonus-pg/forge-of-olympus.svg",
    "Rise of Apollo": "images/bonus-pg/rise-of-apollo.svg",
    "Dragon Hatch": "images/bonus-pg/dragon-hatch.svg",
    "Bounty Gold": "images/bonus-pg/bounty-gold.svg",
    "Sugar Rush": "images/bonus-pg/sugar-rush.svg",
    "Ganesha Gold": "images/bonus-pg/ganesha-gold.svg",
    "Medusa II": "images/bonus-pg/medusa-ii.svg",
    "Fortune Ox": "images/bonus-pg/fortune-ox.svg",
    "Fly Fox": "images/bonus-pg/fly-fox.svg",
    "Butterfly Blossom": "images/bonus-pg/butterfly-blossom.svg",
    "Baccarat Deluxe": "images/bonus-pg/baccarat-deluxe.svg",
    "Queen of Bounty": "images/bonus-pg/queen-of-bounty.svg",
    "Crown of Valor": "images/bonus-pg/crown-of-valor.svg",
    "Jungle Delight": "images/bonus-pg/jungle-delight.svg",
    "Phoenix Rises": "images/bonus-pg/phoenix-rises.svg",
    "Ancient Kingdom": "images/bonus-pg/ancient-kingdom.svg",
    "Golden Empire": "images/bonus-pg/golden-empire.svg",
    "Sweet Bonanza": "images/bonus-pp/sweet-bonanza.svg",
    "Gates of Olympus": "images/bonus-pp/gates-of-olympus.svg",
    "The Dog House": "images/bonus-pp/the-dog-house.svg",
    "Wild West Gold": "images/bonus-pp/wild-west-gold.svg",
    "Starlight Princess": "images/bonus-pp/starlight-princess.svg",
    "Sugar Rush 1000": "images/bonus-pp/sugar-rush-1000.svg",
    "Big Bass Bonanza": "images/bonus-pp/big-bass-bonanza.svg"
};

function createSlotArt(provider, title, colorA, colorB) {
    const label = provider === "PG" ? "PG" : "PP";
    const safeTitle = title.replace(/&/g, "and").replace(/</g, "").replace(/>/g, "");
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220">
          <defs>
            <linearGradient id="grad-${provider}-${safeTitle}" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stop-color="${colorA}"/>
              <stop offset="100%" stop-color="${colorB}"/>
            </linearGradient>
          </defs>
          <rect width="320" height="220" fill="url(#grad-${provider}-${safeTitle})"/>
          <circle cx="260" cy="48" r="52" fill="rgba(255,255,255,0.18)"/>
          <circle cx="62" cy="164" r="42" fill="rgba(255,255,255,0.12)"/>
          <rect x="26" y="26" width="96" height="44" rx="12" fill="rgba(15,23,42,0.25)"/>
          <text x="74" y="56" fill="#ffffff" text-anchor="middle" font-size="22" font-weight="800" font-family="Arial">${label}</text>
          <text x="160" y="108" fill="#ffffff" text-anchor="middle" font-size="26" font-weight="800" font-family="Arial">${provider}</text>
          <text x="160" y="150" fill="rgba(255,255,255,0.9)" text-anchor="middle" font-size="17" font-weight="700" font-family="Arial">${safeTitle.length > 16 ? safeTitle.slice(0, 16) + "..." : safeTitle}</text>
          <rect x="30" y="170" width="260" height="18" rx="9" fill="rgba(15,23,42,0.28)"/>
          <rect x="30" y="170" width="170" height="18" rx="9" fill="rgba(255,255,255,0.24)"/>
        </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function getDailySeed(dateKey) {
    return Array.from(dateKey).reduce(function (sum, char) {
        return sum + char.charCodeAt(0);
    }, 0);
}

function generateRandomPercent() {
    return Number((82 + Math.random() * 14.9).toFixed(1));
}

function getBonusGames() {
    const games = [];
    const pgGames = pgImageFiles.map(function (fileName, index) {
        const name = fileName.replace(/\.[^.]+$/, "");
        return {
            id: "PG-" + (index + 1),
            provider: "PG",
            title: name,
            colorA: index % 2 === 0 ? "#ff8a00" : "#7c3aed",
            colorB: index % 2 === 0 ? "#ffb703" : "#ec4899",
            percent: generateRandomPercent(),
            image: "images/bonus-pg/" + encodeURIComponent(fileName)
        };
    });

    pgGames.forEach(function (game) {
        games.push(game);
    });

    return games;
}

function renderBonusTime() {
    if (!bonusTimeGrid) {
        return;
    }

    const games = getBonusGames();
    bonusTimeGrid.innerHTML = games.map(function (game) {
        const providerClass = game.provider === "PG" ? "provider-pg" : "provider-pp";
        const rateColor = game.percent >= 96 ? "#f59e0b" : "#059669";
        const imageSrc = game.image || gameImageMap[game.title] || "images/default.jpg";

        return `
            <article class="bonus-game-card">
                <img class="bonus-game-image" src="${imageSrc}" alt="${game.title}">
                <div class="bonus-game-info">
                    <div class="bonus-game-meta">
                        <span class="bonus-provider ${providerClass}">${game.provider}</span>
                        <span class="bonus-rate-label">TODAY</span>
                    </div>
                    <h3 class="bonus-game-title">${game.title}</h3>
                    <div class="bonus-game-rate">
                        <span class="bonus-rate-label">PERCENT</span>
                        <span class="bonus-rate-value" style="color:${rateColor}">${game.percent.toFixed(1)}%</span>
                    </div>
                </div>
            </article>
        `;
    }).join("");

    bonusTimeGrid.querySelectorAll(".bonus-game-image").forEach(function (imageElement, index) {
        imageElement.addEventListener("error", function () {
            imageElement.onerror = null;
            imageElement.closest(".bonus-game-card")?.remove();
        });
    });

    const style = document.createElement("style");
    style.textContent = `
        .provider-pg { background: linear-gradient(135deg, #f59e0b, #f97316); }
        .provider-pp { background: linear-gradient(135deg, #0ea5e9, #2563eb); }
    `;
    document.head.appendChild(style);
}

function renderBonusPoster() {
    if (!bonusPosterGrid) {
        return;
    }

    const availableBackgrounds = bonusBackgroundImages.filter(function (backgroundImage) {
        return backgroundImage !== currentBonusBackgroundImage;
    });
    currentBonusBackgroundImage = availableBackgrounds[
        Math.floor(Math.random() * availableBackgrounds.length)
    ] || bonusBackgroundImages[0];
    const posterCard = document.querySelector(".bonus-poster-card");
    if (posterCard) {
        posterCard.style.setProperty("--bonus-background", `url("${currentBonusBackgroundImage}")`);
        posterCard.style.backgroundImage = `linear-gradient(rgba(5, 6, 9, 0.25), rgba(5, 6, 9, 0.42)), url("${currentBonusBackgroundImage}")`;
    }

    if (bonusPosterDate) {
        bonusPosterDate.textContent = new Intl.DateTimeFormat("th-TH", {
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(new Date());
    }

    const games = getBonusGames().sort(function () {
        return Math.random() - 0.5;
    }).slice(0, 12);
    currentBonusPosterGames = games;

    bonusPosterGrid.innerHTML = games.map(function (game, index) {
        return `
            <article class="bonus-poster-item">
                <img src="${game.image}" alt="${game.title}">
                <div class="bonus-poster-caption">
                    <strong>${game.title}</strong>
                    <span>PG <b>${game.percent.toFixed(1)}%</b></span>
                </div>
            </article>
        `;
    }).join("");

    bonusPosterGrid.querySelectorAll("img").forEach(function (imageElement) {
        imageElement.addEventListener("error", function () {
            imageElement.closest(".bonus-poster-item")?.remove();
        });
    });

    scheduleBonusPosterRefresh();
}

function scheduleBonusPosterRefresh() {
    if (bonusPosterMidnightTimer) {
        clearTimeout(bonusPosterMidnightTimer);
    }

    const now = new Date();
    const nextMidnight = new Date(now);
    nextMidnight.setHours(24, 0, 0, 0);
    bonusPosterMidnightTimer = setTimeout(function () {
        renderBonusPoster();
    }, nextMidnight.getTime() - now.getTime());
}

async function copyDisplayedBonusPoster() {
    const posterCard = document.querySelector(".bonus-poster-card");
    const button = document.getElementById("copyBonusPoster");
    const status = document.getElementById("copyBonusPosterStatus");
    if (!posterCard) {
        return;
    }
    status.textContent = "กำลังเตรียมรูป...";

    const bounds = posterCard.getBoundingClientRect();
    const scale = 4;
    const clone = posterCard.cloneNode(true);
    const inlineComputedStyles = function (sourceElement, targetElement) {
        const computedStyle = window.getComputedStyle(sourceElement);
        Array.from(computedStyle).forEach(function (propertyName) {
            targetElement.style.setProperty(
                propertyName,
                computedStyle.getPropertyValue(propertyName),
                computedStyle.getPropertyPriority(propertyName)
            );
        });
        Array.from(sourceElement.children).forEach(function (sourceChild, index) {
            if (targetElement.children[index]) {
                inlineComputedStyles(sourceChild, targetElement.children[index]);
            }
        });
    };
    inlineComputedStyles(posterCard, clone);
    clone.style.width = bounds.width + "px";
    clone.style.height = bounds.height + "px";
    clone.querySelector(".bonus-poster-actions")?.remove();
    clone.querySelectorAll("img").forEach(function (imageElement) {
        imageElement.src = new URL(imageElement.getAttribute("src"), window.location.href).href;
    });
    clone.style.backgroundImage = `linear-gradient(rgba(5, 6, 9, 0.25), rgba(5, 6, 9, 0.42)), url("${new URL(currentBonusBackgroundImage, window.location.href).href}")`;

    await Promise.all(Array.from(clone.querySelectorAll("img")).map(function (imageElement) {
        return new Promise(function (resolve) {
            if (imageElement.complete) {
                resolve();
                return;
            }
            imageElement.onload = resolve;
            imageElement.onerror = resolve;
        });
    }));

    let stylesheetText = "";
    Array.from(document.styleSheets).forEach(function (stylesheet) {
        try {
            stylesheetText += Array.from(stylesheet.cssRules).map(function (rule) {
                return rule.cssText;
            }).join("\n");
        } catch (error) {
            return;
        }
    });

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${bounds.width * scale}" height="${bounds.height * scale}" viewBox="0 0 ${bounds.width} ${bounds.height}">
        <foreignObject width="100%" height="100%">
            <div xmlns="http://www.w3.org/1999/xhtml" style="width:${bounds.width}px;height:${bounds.height}px">
                <style>${stylesheetText}.bonus-poster-actions{display:none!important}</style>
                ${clone.outerHTML}
            </div>
        </foreignObject>
    </svg>`;
    const svgBlob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const image = new Image();
    image.src = URL.createObjectURL(svgBlob);
    await new Promise(function (resolve) {
        image.onload = resolve;
        image.onerror = resolve;
    });

    const canvas = document.createElement("canvas");
    canvas.width = bounds.width * scale;
    canvas.height = bounds.height * scale;
    const canvasContext = canvas.getContext("2d");
    canvasContext.imageSmoothingEnabled = true;
    canvasContext.imageSmoothingQuality = "high";
    canvasContext.drawImage(image, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(image.src);
    const blob = await new Promise(function (resolve) {
        canvas.toBlob(resolve, "image/png");
    });

    try {
        await navigator.clipboard.write([new ClipboardItem({
            "image/png": blob,
            "text/html": new Blob([clone.outerHTML], { type: "text/html" })
        })]);
        button.textContent = "คัดลอกแล้ว";
        status.textContent = "คัดลอกแล้ว";
    } catch (error) {
        const downloadLink = document.createElement("a");
        downloadLink.download = "bonus-time.png";
        downloadLink.href = URL.createObjectURL(blob);
        downloadLink.click();
        URL.revokeObjectURL(downloadLink.href);
        button.textContent = "ดาวน์โหลดรูปแล้ว";
        status.textContent = "คัดลอกอัตโนมัติไม่ได้ จึงดาวน์โหลดรูปแล้ว";
    }
    setTimeout(function () { button.textContent = "คัดลอกทั้งโปสเตอร์"; }, 1800);
}

async function copyWithHtml2Canvas() {
    const posterCard = document.querySelector(".bonus-poster-card");
    const actions = document.querySelector(".bonus-poster-actions");
    const button = document.getElementById("copyBonusPoster");
    const status = document.getElementById("copyBonusPosterStatus");
    status.textContent = "กำลังเตรียมรูป...";
    actions.style.display = "none";
    try {
        const canvas = await window.html2canvas(posterCard, {
            scale: 1.0,
            useCORS: true,
            backgroundColor: null,
            imageTimeout: 15000
        });
        const blob = await new Promise(function (resolve) {
            canvas.toBlob(resolve, "image/png");
        });
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        button.textContent = "คัดลอกแล้ว";
        status.textContent = "คัดลอกแล้ว";
        setTimeout(function () { button.textContent = "คัดลอกทั้งโปสเตอร์"; }, 1800);
    } finally {
        actions.style.display = "grid";
    }
}

async function copyBonusPoster() {
    try {
        if (typeof window.html2canvas === "function") {
            return await copyWithHtml2Canvas();
        }
        return await copyDisplayedBonusPoster();
    } catch (error) {
        const status = document.getElementById("copyBonusPosterStatus");
        if (status) {
            status.textContent = "คัดลอกไม่สำเร็จ ลองกดใหม่อีกครั้ง";
        }
        console.error("Copy bonus poster failed", error);
        return;
    }
    /* Legacy canvas fallback retained below for older browser debugging. */
    const button = document.getElementById("copyBonusPoster");
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    const canvasWidth = 1600;
    const canvasHeight = 1960;
    const margin = 56;
    const cardGap = 22;
    const cardWidth = (canvasWidth - margin * 2 - cardGap * 3) / 4;
    const cardHeight = 360;

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    context.fillStyle = "#08090d";
    context.fillRect(0, 0, canvasWidth, canvasHeight);

    const background = new Image();
    background.src = currentBonusBackgroundImage;
    await new Promise(function (resolve) {
        background.onload = resolve;
        background.onerror = resolve;
    });
    if (background.complete && background.naturalWidth) {
        context.globalAlpha = 0.42;
        context.drawImage(background, 0, 0, canvasWidth, canvasHeight);
        context.globalAlpha = 1;
    }

    context.textAlign = "left";
    context.fillStyle = "#f8c744";
    context.font = "italic 900 52px Arial";
    context.shadowColor = "#8a5300";
    context.shadowBlur = 10;
    context.fillText("LSM99", 70, 92);
    context.shadowBlur = 0;
    context.textAlign = "center";
    context.fillStyle = "#fbbf24";
    context.font = "900 72px Arial";
    context.strokeStyle = "#7c2d12";
    context.lineWidth = 10;
    context.strokeText("BONUS TIME", canvasWidth / 2, 220);
    context.fillStyle = "#ffd45a";
    context.fillText("BONUS TIME", canvasWidth / 2, 220);
    context.fillStyle = "#111827";
    context.fillRect(canvasWidth / 2 - 250, 255, 500, 78);
    context.strokeStyle = "#fbbf24";
    context.lineWidth = 3;
    context.strokeRect(canvasWidth / 2 - 250, 255, 500, 78);
    context.fillStyle = "#fef3c7";
    context.font = "900 34px Arial";
    context.fillText(bonusPosterDate ? bonusPosterDate.textContent : "", canvasWidth / 2, 305);

    for (let index = 0; index < currentBonusPosterGames.length; index += 1) {
        const game = currentBonusPosterGames[index];
        const column = index % 4;
        const row = Math.floor(index / 4);
        const x = margin + column * (cardWidth + cardGap);
        const y = 365 + row * (cardHeight + cardGap);
        const image = new Image();
        image.src = game.image;
        await new Promise(function (resolve) {
            image.onload = resolve;
            image.onerror = resolve;
        });
        context.fillStyle = "#160d08";
        context.fillRect(x, y, cardWidth, cardHeight);
        if (image.complete && image.naturalWidth) {
            context.drawImage(image, x, y, cardWidth, cardWidth);
        }
        context.strokeStyle = "#d49b00";
        context.lineWidth = 5;
        context.strokeRect(x, y, cardWidth, cardHeight);
        context.fillStyle = "#160d08";
        context.fillRect(x, y + cardWidth, cardWidth, cardHeight - cardWidth);
        context.fillStyle = "#ffffff";
        context.font = "800 25px Arial";
        context.fillText(game.title.slice(0, 21), x + cardWidth / 2, y + cardWidth + 35);
        context.fillStyle = "#fbbf24";
        context.font = "800 20px Arial";
        context.fillText("PG", x + 35, y + cardHeight - 18);
        context.fillStyle = "#ffffff";
        context.font = "900 44px Arial";
        context.fillText(game.percent.toFixed(1) + "%", x + cardWidth - 65, y + cardHeight - 18);
    }

    const blob = await new Promise(function (resolve) {
        canvas.toBlob(resolve, "image/png");
    });
    try {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        button.textContent = "คัดลอกแล้ว";
        setTimeout(function () { button.textContent = "คัดลอกทั้งโปสเตอร์"; }, 1800);
    } catch (error) {
        const link = document.createElement("a");
        link.download = "bonus-time.png";
        link.href = URL.createObjectURL(blob);
        link.click();
        URL.revokeObjectURL(link.href);
        button.textContent = "ดาวน์โหลดรูปแล้ว";
        setTimeout(function () { button.textContent = "คัดลอกทั้งโปสเตอร์"; }, 1800);
    }
}

// ===================================================
// ระบบเมนู ACTIVE
// ใช้ data-page บนเมนูสำหรับเว็บแบบแยกไฟล์
// ===================================================

function setActiveMenu(pageId) {
    const menus = document.querySelectorAll(".menu-btn[data-page]");

    menus.forEach(function (menu) {
        menu.classList.toggle(
            "active",
            menu.getAttribute("data-page") === pageId
        );
    });
}

// ===================================================
// เมนูหน้าเดียว: เปลี่ยน section โดยไม่โหลด HTML ใหม่
// ===================================================

document.querySelectorAll(".menu-btn[data-page]").forEach(function (menu) {
    menu.addEventListener("click", function (event) {
        const pageId = menu.getAttribute("data-page");

        if (!document.getElementById(pageId)) {
            return;
        }

        event.preventDefault();
        showPage(pageId);
        history.replaceState(null, "", "#" + pageId);
    });
});

// ===================================================
// เปลี่ยนหน้า
// ===================================================

function showPage(pageId) {

    const pages = [

        "webPage",
        "brakePage",
        "FreeGame",
        "stepover",
        "Baccarat",
        "Baccarat2",
        "Baccarat3",
        "bonusTime",
        "bonusPoster",
        "COMMISSION"

    ];


    // -------------------------------------------------
    // ซ่อนทุกหน้า
    // -------------------------------------------------

    pages.forEach(function (id) {

        const page =
            document.getElementById(id);


        if (page) {

            page.hidden = true;

        }

    });


    // -------------------------------------------------
    // แสดงหน้าที่เลือก
    // -------------------------------------------------

    const page =
        document.getElementById(pageId);


    if (page) {

        page.hidden = false;

    }


    // -------------------------------------------------
    // ⭐ เปลี่ยนสีเมนู Active
    // -------------------------------------------------

    setActiveMenu(pageId);


    // -------------------------------------------------
    // ถ้าเปิดหน้า LINK WEB
    // ให้วาดรูปใหม่
    // -------------------------------------------------

    if (pageId === "webPage") {

        setTimeout(function () {

            drawImage();

        }, 50);

    }


    // -------------------------------------------------
    // ถ้าเปิดหน้า BRAKE
    // ให้อัปเดตรูป
    // -------------------------------------------------

    if (pageId === "brakePage") {

        setTimeout(function () {

            updateBrakeImage();

        }, 50);

    }

    if (pageId === "bonusTime") {
        renderBonusTime();
    }

    if (pageId === "bonusPoster") {
        renderBonusPoster();
    }

}


// ===================================================
// LINK WEB
// เปลี่ยนรูปตามตัวเลือก
// ===================================================

if (gameLink) {

    gameLink.addEventListener(
        "change",
        function () {

            const selected =
                this.options[
                    this.selectedIndex
                ];


            const image =
                selected.getAttribute(
                    "data-image"
                );


            if (image) {

                currentImage = image;

            } else {

                currentImage =
                    "images/default.jpg";

            }


            drawImage();

        }
    );

}


// ===================================================
// โหลดรูปแบบปลอดภัย
// ===================================================

const imageCache = new Map();

function loadImage(src, callback) {

    if (imageCache.has(src)) {
        callback(imageCache.get(src));
        return;
    }

    const img = new Image();


    img.onload = function () {

        imageCache.set(src, img);
        callback(img);

    };


    img.onerror = function () {

        console.error(
            "ไม่สามารถโหลดรูปได้:",
            src
        );


        if (
            src !==
            "images/default.jpg"
        ) {

            const defaultImg =
                new Image();


            defaultImg.onload =
                function () {

                    callback(
                        defaultImg
                    );

                };


            defaultImg.onerror =
                function () {

                    console.error(
                        "ไม่สามารถโหลด images/default.jpg ได้"
                    );

                };


            defaultImg.src =
                "images/default.jpg";

        }

    };


    img.src = src;

}


// ===================================================
// วาดรูป LINK WEB
// ===================================================

function drawImage() {

    if (!canvas || !ctx) {

        return;

    }


    loadImage(
        currentImage,
        function (img) {

            canvas.width =
                img.naturalWidth ||
                img.width;


            canvas.height =
                img.naturalHeight ||
                img.height;


            ctx.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );


            ctx.drawImage(
                img,
                0,
                0,
                canvas.width,
                canvas.height
            );

        }
    );

}


// ===================================================
// โหลดรูปแรก
// ===================================================

drawImage();
renderBonusTime();


// ===================================================
// LINK WEB
// ปุ่มบันทึก
// ===================================================

function saveData() {

    const user =
        document.getElementById(
            "username"
        ).value.trim();


    const pass =
        document.getElementById(
            "password"
        ).value.trim();


    const game =
        document.getElementById(
            "gameLink"
        );


    const link =
        game.value;


    const name =
        game.options[
            game.selectedIndex
        ].text.trim();


    // ===================================================
    // วาด USER / PASSWORD ลงรูป
    // ===================================================

    const selected =
        game.options[
            game.selectedIndex
        ];


    const image =
        selected.getAttribute(
            "data-image"
        ) ||
        "images/default.jpg";


    currentImage = image;


    loadImage(
        currentImage,
        function (img) {

            canvas.width =
                img.naturalWidth ||
                img.width;


            canvas.height =
                img.naturalHeight ||
                img.height;


            ctx.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );


            // วาดรูปพื้นหลัง

            ctx.drawImage(
                img,
                0,
                0,
                canvas.width,
                canvas.height
            );


            // ===================================================
            // ตำแหน่ง USER
            // ===================================================

            const userX =
                Number(
                    selected.dataset.userX
                ) || 100;


            const userY =
                Number(
                    selected.dataset.userY
                ) || 295;


            // ===================================================
            // ตำแหน่ง PASSWORD
            // ===================================================

            const passX =
                Number(
                    selected.dataset.passX
                ) || 100;


            const passY =
                Number(
                    selected.dataset.passY
                ) || 375;


            // ===================================================
            // ตั้งค่าข้อความ
            // ===================================================

            ctx.fillStyle =
                "#ff0000";


            ctx.font =
                "bold 20px Arial";


            ctx.textBaseline =
                "alphabetic";


            // USER

            ctx.fillText(
                user || "-",
                userX,
                userY
            );


            // PASSWORD

            ctx.fillText(
                pass || "-",
                passX,
                passY
            );

        }
    );


    // ===================================================
    // แสดงผลด้านข้าง
    // ===================================================

    const result =
        document.getElementById(
            "result"
        );


    const result2 =
        document.getElementById(
            "result2"
        );


    if (result) {

        result.style.display =
            "block";


        result.innerHTML = `

            <h2>ข้อมูล LOGIN</h2>

            <b>USER :</b>
            ${escapeHtml(user || "-")}

            <br>

            <b>PASS :</b>
            ${escapeHtml(pass || "-")}

            <br><br>

            <b>ทางเข้าเล่น</b>

            <br>

            ${
                link
                ?
                `<a
                    href="${escapeAttribute(link)}"
                    target="_blank"
                    rel="noopener noreferrer">

                    ${escapeHtml(link)}

                </a>`
                :
                "กรุณาเลือกทางเข้าเล่น"
            }

            <br><br>

            <b>แนะนำให้เข้าเล่นผ่าน</b>

            <br>

            Google Chrome หรือ Safari

            <br><br>

            เพื่อความรวดเร็ว เสถียร

            <br>

            และภาพที่คมชัดขณะเข้าเล่น

        `;

    }


    // ===================================================
    // กล่องผลลัพธ์ที่ 2
    // ===================================================

    if (result2) {

        result2.style.display =
            "block";


        result2.innerHTML = `

            <h2>LOGIN LINK</h2>

            <b>เว็บไซต์ :</b>

            ${escapeHtml(name || "-")}

            <br><br>

            <a
                href="${escapeAttribute(
                    link || "#"
                )}"
                target="_blank"
                rel="noopener noreferrer">

                เปิด LINK

            </a>

        `;

    }

}


// ===================================================
// ปุ่มยกเลิก LINK
// ===================================================

const cancelButtons =
    document.querySelectorAll(
        ".secondary"
    );


cancelButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                const parent =
                    button.closest(
                        ".card"
                    );


                if (!parent) {

                    return;

                }


                const inputs =
                    parent.querySelectorAll(
                        "input:not([type='date']), select"
                    );


                inputs.forEach(
                    function (input) {

                        if (
                            input.tagName ===
                            "SELECT"
                        ) {

                            input.selectedIndex =
                                0;

                        }

                        else {

                            if (
                                input.id !==
                                    "game" &&
                                input.id !==
                                    "casino" &&
                                input.id !==
                                    "sport" &&
                                input.id !==
                                    "lotto"
                            ) {

                                input.value =
                                    "";

                            }

                        }

                    }
                );

            }
        );

    }
);


// ===================================================
// ระบบพักเบรก
// ===================================================

const brakeTime =
    document.getElementById(
        "brakeTime"
    );


const brakeImage =
    document.getElementById(
        "brakeImage"
    );


const brakeStartTime =
    document.getElementById(
        "brakeStartTime"
    );


const brakeTimeSelect =
    document.getElementById(
        "brakeTime"
    );


const brakeEndTime =
    document.getElementById(
        "brakeEndTime"
    );


// ===================================================
// อัปเดตรูป BRAKE
// ===================================================

function updateBrakeImage() {

    if (
        !brakeTime ||
        !brakeImage
    ) {

        return;

    }


    const selected =
        brakeTime.options[
            brakeTime.selectedIndex
        ];


    if (!selected) {

        brakeImage.src =
            "images/default.jpg";

        return;

    }


    const image =
        selected.getAttribute(
            "data-image"
        );


    if (image) {

        // ใช้ URL เดิมเพื่อให้เบราว์เซอร์ใช้ cache รูปภาพ
        brakeImage.src = image;

    }

    else {

        brakeImage.src =
            "images/default.jpg";

    }

}


// ===================================================
// เมื่อเลือกระยะเวลาเบรก
// ===================================================

if (brakeTime) {

    brakeTime.addEventListener(
        "change",
        function () {

            updateBrakeImage();

            calculateBrakeTime();

        }
    );

}


// ===================================================
// คำนวณเวลาเลิกเบรก
// ===================================================

function calculateBrakeTime() {

    if (
        !brakeStartTime ||
        !brakeTimeSelect ||
        !brakeEndTime
    ) {

        return;

    }


    const start =
        brakeStartTime.value.trim();


    const selectedValue =
        brakeTimeSelect.value;


    if (
        !start ||
        !selectedValue
    ) {

        brakeEndTime.value =
            "";

        return;

    }


    // ===================================================
    // ทำงานนอกสถานที่
    // ===================================================

    if (
        selectedValue ===
        "ทำงานนอกสถานที่"
    ) {

        brakeEndTime.value =
            "-";

        return;

    }


    // ===================================================
    // รองรับ 12.00 / 12:00 / 1200
    // ===================================================

    let cleanTime =
        start.replace(
            ":",
            "."
        );


    let parts =
        cleanTime.split(".");


    let hour =
        Number(parts[0]);


    let minute =
        Number(
            parts[1] || 0
        );


    // กรณีพิมพ์ 1200

    if (
        parts.length === 1 &&
        String(hour).length === 4
    ) {

        const text =
            String(hour);


        hour =
            Number(
                text.substring(
                    0,
                    2
                )
            );


        minute =
            Number(
                text.substring(
                    2,
                    4
                )
            );

    }


    if (
        isNaN(hour) ||
        isNaN(minute)
    ) {

        brakeEndTime.value =
            "";

        return;

    }


    // ===================================================
    // ตรวจสอบเวลา
    // ===================================================

    if (
        hour < 0 ||
        hour > 23 ||
        minute < 0 ||
        minute > 59
    ) {

        brakeEndTime.value =
            "";

        return;

    }


    // ===================================================
    // ดึงจำนวนนาที
    // ===================================================

    let addMinute =
        Number(
            selectedValue.replace(
                " นาที",
                ""
            )
        );


    if (
        isNaN(addMinute)
    ) {

        brakeEndTime.value =
            "";

        return;

    }


    // ===================================================
    // รวมเวลา
    // ===================================================

    minute +=
        addMinute;


    hour +=
        Math.floor(
            minute / 60
        );


    minute =
        minute % 60;


    hour =
        hour % 24;


    // ===================================================
    // แสดงผล
    // ===================================================

    const result =

        String(hour)
            .padStart(2, "0")

        +

        "."

        +

        String(minute)
            .padStart(2, "0");


    brakeEndTime.value =
        result;

}


// ===================================================
// เมื่อพิมพ์เวลาเริ่ม
// ===================================================

if (brakeStartTime) {

    brakeStartTime.addEventListener(
        "input",
        calculateBrakeTime
    );

}


// ===================================================
// format เวลา
// ===================================================

function formatTime(time) {

    if (!time) {

        return "-";

    }


    if (time === "-") {

        return "-";

    }


    let cleanTime =
        time.replace(
            ":",
            "."
        );


    let parts =
        cleanTime.split(".");


    let hour =
        parts[0].padStart(
            2,
            "0"
        );


    let minute =
        parts[1] ||
        "00";


    return (
        hour +
        "." +
        minute
    );

}


// ===================================================
// บันทึก BRAKE
// ===================================================

function saveBrake() {

    const name =
        localStorage.getItem(
            "Username"
        ) || "";


    const position =
        document.getElementById(
            "position"
        ).value;


    const time =
        document.getElementById(
            "brakeTime"
        ).value;


    let startTime =
        formatTime(
            document.getElementById(
                "brakeStartTime"
            ).value
        );


    let endTime =
        formatTime(
            document.getElementById(
                "brakeEndTime"
            ).value
        );


    if (
        time ===
        "ทำงานนอกสถานที่"
    ) {

        startTime = "-";

        endTime = "-";

    }


    const result =
        document.getElementById(
            "brakeResult"
        );


    if (!result) {

        return;

    }


    result.style.display =
        "block";


    result.innerHTML = `

        <h2>ข้อมูลพักเบรก</h2>

        <b>ชื่อพนักงาน :</b>

        ${escapeHtml(
            name || "-"
        )}

        <br>

        <b>ตำแหน่ง :</b>

        ${escapeHtml(
            position || "-"
        )}

        <br><br>

        <b>เวลาพัก :</b>

        ${escapeHtml(
            time || "-"
        )}

        <br>

        <b>ระยะเวลาเบรก :</b>

        ${
            time ===
            "ทำงานนอกสถานที่"

            ?

            "-"

            :

            `${startTime} น. ถึง ${endTime} น.`
        }

        <br><br>

        <b>LINK BRAKE :</b>

        <br>

        <a
            href="https://docs.google.com/spreadsheets/d/1GPbHKGkSMWanrQU_1gIEorN7NsDXbyBBa-bquFfAOIY/edit?gid=784560561#gid=784560561"
            target="_blank"
            rel="noopener noreferrer">

            เปิด Google Sheet

        </a>

    `;

}


// ===================================================
// FREE GAME X5
// ===================================================

function saveFreeGame() {

    const user =
        document.getElementById(
            "freeUser"
        ).value;


    const amount =
        document.getElementById(
            "freeAmount"
        ).value;


    const remark =
        document.getElementById(
            "freeRemark"
        ).value;


    const result =
        document.getElementById(
            "freeResult"
        );


    const result2 =
        document.getElementById(
            "freeResult2"
        );


    const result5 =
        document.getElementById(
            "freeResult5"
        );


    const promotion =
        document.getElementById(
            "namepromotion"
        ).value ||
        "โปรโมชั่นฟรีเกม X5";


    const bet =
        Number(remark) || 0;


    const bonus =
        Math.min(
            bet * 5,
            10000
        );


    result.style.display =
        "block";


    result2.style.display =
        "block";


    result5.style.display =
        "block";


    result.innerHTML = `

        <strong>
            ดำเนินการเติมโบนัส
        </strong>

        <br>

        <strong>
            ให้คุณลูกค้าเรียบร้อยแล้วค่ะ
        </strong>

        <br><br>

        <strong>
            ชื่อโปรโมชั่น :
            ${escapeHtml(
                promotion
            )}
        </strong>

        <br>

        ผู้ใช้งาน :
        ${escapeHtml(user)}

        <br>

        เลขบิลเดิมพัน :
        ${escapeHtml(amount)}

        <br><br>

        ยอดเดิมพัน :
        เบท ${bet.toLocaleString(
            "th-TH"
        )} X 5

        <br>

        เติมโบนัส :
        ${bonus.toLocaleString(
            "th-TH"
        )}
        บาท

    `;


    result2.innerHTML = `

        <strong>
            ชื่อโปรโมชั่น :
            ${escapeHtml(
                promotion
            )}
        </strong>

        <br>

        ๏ ผู้ใช้งาน :
        ${escapeHtml(user)}

        <br>

        ๏ เลขบิลเดิมพัน :
        ${escapeHtml(amount)}

        <br>

        ๏ ยอดเดิมพัน :
        เบท ${bet.toLocaleString(
            "th-TH"
        )} X 5

        <br>

        ๏ เติมโบนัส :
        ${bonus.toLocaleString(
            "th-TH"
        )}
        บาท

        <br>

        ๏ ผู้เติมโบนัส :
        ${escapeHtml(
            localStorage.getItem(
                "Username"
            ) || "-"
        )}

    `;


    result5.innerHTML = `

        <strong>

            ${escapeHtml(
                promotion
            )}

            :

            ${escapeHtml(
                amount
            )}

            โบนัส :

            ${bonus.toLocaleString(
                "th-TH"
            )}

            บาท

        </strong>

    `;

}


// ===================================================
// STEP OVER
// ===================================================

function savestepover() {

    const user =
        document.getElementById(
            "freeUser2"
        ).value;


    const amount =
        document.getElementById(
            "freeAmount2"
        ).value;


    const remark =
        document.getElementById(
            "freeRemark2"
        ).value;


    const result3 =
        document.getElementById(
            "freeResult3"
        );


    const result4 =
        document.getElementById(
            "freeResult4"
        );


    const result6 =
        document.getElementById(
            "freeResult6"
        );


    const stepOver =
        Number(
            document.getElementById(
                "stepOver"
            ).value
        );


    let bonusMultiplier = 1;


    if (
        stepOver >= 3 &&
        stepOver <= 4
    ) {

        bonusMultiplier = 1;

    }

    else if (
        stepOver >= 5 &&
        stepOver <= 6
    ) {

        bonusMultiplier = 2;

    }

    else if (
        stepOver >= 7 &&
        stepOver <= 8
    ) {

        bonusMultiplier = 4;

    }


    const bet =
        Number(remark) || 0;


    const bonus =
        Math.min(
            bet * bonusMultiplier,
            5000
        );


    result3.style.display =
        "block";


    result4.style.display =
        "block";


    result6.style.display =
        "block";


    result3.innerHTML = `

        <strong>
            ดำเนินการเติมโบนัส
        </strong>

        <br>

        <strong>
            ให้คุณลูกค้าเรียบร้อยแล้วค่ะ
        </strong>

        <br><br>

        <strong>
            ชื่อโปรโมชั่น :
            สเต็ปผิดหมด
        </strong>

        <br>

        ผู้ใช้งาน :
        ${escapeHtml(user)}

        <br>

        เลขบิลเดิมพัน :
        ${escapeHtml(amount)}

        <br><br>

        ยอดเดิมพัน :
        ${bet.toLocaleString(
            "th-TH"
        )}
        บาท
        -->
        สเต็ป ${stepOver}

        <br>

        เติมโบนัส :
        ${bonus.toLocaleString(
            "th-TH"
        )}
        บาท

    `;


    result4.innerHTML = `

        <strong>
            ชื่อโปรโมชั่น :
            สเต็ปผิดหมด
        </strong>

        <br>

        ๏ ผู้ใช้งาน :
        ${escapeHtml(user)}

        <br>

        ๏ เลขบิลเดิมพัน :
        ${escapeHtml(amount)}

        <br>

        ๏ ยอดเดิมพัน :
        ${bet.toLocaleString(
            "th-TH"
        )}
        บาท
        -->
        สเต็ป ${stepOver}

        <br>

        ๏ เติมโบนัส :
        ${bonus.toLocaleString(
            "th-TH"
        )}
        บาท

        <br>

        ๏ ผู้เติมโบนัส :
        ${escapeHtml(
            localStorage.getItem(
                "Username"
            ) || "-"
        )}

    `;


    result6.innerHTML = `

        <strong>

            สเต็ปผิดหมด :
            ${escapeHtml(amount)}

            -->

            สเต็ป ${stepOver}

            โบนัส :

            ${bonus.toLocaleString(
                "th-TH"
            )}
            บาท

        </strong>

    `;

}


// ===================================================
// BACCARAT 3 CARD
// ===================================================

function savebaccarat3card() {

    const user =
        document.getElementById(
            "freeUser3"
        ).value;


    const amount =
        document.getElementById(
            "freeAmount3"
        ).value;


    const remark =
        document.getElementById(
            "freeRemark3"
        ).value;


    const promotion =
        document.getElementById(
            "baccaratPromotion"
        ).value;


    const result7 =
        document.getElementById(
            "freeResult7"
        );


    const result8 =
        document.getElementById(
            "freeResult8"
        );


    const result9 =
        document.getElementById(
            "freeResult9"
        );


    let bonusMultiplier = 1;


    if (
        promotion ===
        "ไพ่ตองธรรมดา"
    ) {

        bonusMultiplier = 1;

    }

    else if (
        promotion ===
        "ไพ่เรียงฟรัช"
    ) {

        bonusMultiplier = 2;

    }

    else if (
        promotion ===
        "ไพ่ตองเพอร์เฟค"
    ) {

        bonusMultiplier = 5;

    }


    const bet =
        Number(remark) || 0;


    const bonus =
        Math.min(
            bet * bonusMultiplier,
            5000
        );


    result7.style.display =
        "block";


    result8.style.display =
        "block";


    result9.style.display =
        "block";


    result7.innerHTML = `

        <strong>
            ดำเนินการเติมโบนัส
        </strong>

        <br>

        <strong>
            ให้คุณลูกค้าเรียบร้อยแล้วค่ะ
        </strong>

        <br><br>

        <strong>
            ชื่อโปรโมชั่น :
            ${escapeHtml(
                promotion
            )}
        </strong>

        <br>

        ผู้ใช้งาน :
        ${escapeHtml(user)}

        <br>

        เลขบิลเดิมพัน :
        ${escapeHtml(amount)}

        <br><br>

        ยอดเดิมพัน :
        เบท ${bet.toLocaleString(
            "th-TH"
        )}
        บาท

        <br>

        เติมโบนัส :
        ${bonus.toLocaleString(
            "th-TH"
        )}
        บาท

    `;


    result8.innerHTML = `

        <strong>
            ชื่อโปรโมชั่น :
            ${escapeHtml(
                promotion
            )}
        </strong>

        <br>

        ๏ ผู้ใช้งาน :
        ${escapeHtml(user)}

        <br>

        ๏ เลขบิลเดิมพัน :
        ${escapeHtml(amount)}

        <br>

        ๏ ยอดเดิมพัน :
        เบท ${bet.toLocaleString(
            "th-TH"
        )}
        บาท

        <br>

        ๏ เติมโบนัส :
        ${bonus.toLocaleString(
            "th-TH"
        )}
        บาท

        <br>

        ๏ ผู้เติมโบนัส :
        ${escapeHtml(
            localStorage.getItem(
                "Username"
            ) || "-"
        )}

    `;


    result9.innerHTML = `

        <strong>

            ${escapeHtml(
                promotion
            )}

            :

            ${escapeHtml(
                amount
            )}

            โบนัส :

            ${bonus.toLocaleString(
                "th-TH"
            )}

            บาท

        </strong>

    `;

}


// ===================================================
// BACCARAT LOSE 1
// ===================================================

function Baccarat2() {

    const user =
        document.getElementById(
            "freeUser4"
        ).value;


    const amount =
        document.getElementById(
            "freeAmount4"
        ).value;


    const remark =
        Number(
            document.getElementById(
                "freeRemark4"
            ).value
        ) || 0;


    const result10 =
        document.getElementById(
            "freeResult10"
        );


    const result11 =
        document.getElementById(
            "freeResult11"
        );


    const result12 =
        document.getElementById(
            "freeResult12"
        );


    const bonus =
        remark * 0.05;


    result10.style.display =
        "block";


    result11.style.display =
        "block";


    result12.style.display =
        "block";


    result10.innerHTML = `

        <strong>
            ดำเนินการเติมโบนัส
        </strong>

        <br>

        <strong>
            ให้คุณลูกค้าเรียบร้อยแล้วค่ะ
        </strong>

        <br><br>

        <strong>
            ชื่อโปรโมชั่น :
            ไพ่บาคาร่าแพ้ 1 แต้ม
        </strong>

        <br>

        ผู้ใช้งาน :
        ${escapeHtml(user)}

        <br>

        เลขบิลเดิมพัน :
        ${escapeHtml(amount)}

        <br><br>

        ยอดเดิมพัน :
        เบท ${remark.toLocaleString(
            "th-TH"
        )}
        X 5%

        <br>

        เติมโบนัส :
        ${bonus.toLocaleString(
            "th-TH"
        )}
        บาท

    `;


    result11.innerHTML = `

        <strong>
            ชื่อโปรโมชั่น :
            ไพ่บาคาร่าแพ้ 1 แต้ม
        </strong>

        <br>
        

        ๏ ผู้ใช้งาน :
        ${escapeHtml(user)}

        <br>

        ๏ เลขบิลเดิมพัน :
        ${escapeHtml(amount)}

        <br>

        ๏ ยอดเดิมพัน :
        เบท ${remark.toLocaleString(
            "th-TH"
        )}
        X 5%

        <br>

        ๏ เติมโบนัส :
        ${bonus.toLocaleString(
            "th-TH"
        )}
        บาท

        <br>

        ๏ ผู้เติมโบนัส :
        ${escapeHtml(
            localStorage.getItem(
                "Username"
            ) || "-"
        )}

    `;


    result12.innerHTML = `

        <strong>

            ไพ่บาคาร่าแพ้ 1 แต้ม :

            ${escapeHtml(amount)}

            โบนัส :

            ${bonus.toLocaleString(
                "th-TH"
            )}

            บาท

        </strong>

    `;

}


// ===================================================
// BACCARAT 10 STEAK
// ===================================================

function savebaccarat10steak() {

    const user =
        document.getElementById(
            "freeUser5"
        ).value;


    const amount =
        document.getElementById(
            "freeAmount5"
        ).value;


    const promotion =
        document.getElementById(
            "savebaccarat10steak"
        ).value;


    const result13 =
        document.getElementById(
            "freeResult13"
        );


    const result14 =
        document.getElementById(
            "freeResult14"
        );


    const result15 =
        document.getElementById(
            "freeResult15"
        );


    let bonus = 0;


    if (
        promotion ===
        "10 ตาติด"
    ) {

        bonus = 20000;

    }

    else if (
        promotion ===
        "15 ตาติด"
    ) {

        bonus = 30000;

    }

    else if (
        promotion ===
        "20 ตาติด"
    ) {

        bonus = 100000;

    }


    result13.style.display =
        "block";


    result14.style.display =
        "block";


    result15.style.display =
        "block";


    result13.innerHTML = `

        <strong>
            ดำเนินการเติมโบนัส
        </strong>

        <br>

        <strong>
            ให้คุณลูกค้าเรียบร้อยแล้วค่ะ
        </strong>

        <br><br>

        <strong>
            ชื่อโปรโมชั่น :
            ${escapeHtml(
                promotion
            )}
        </strong>

        <br>

        ผู้ใช้งาน :
        ${escapeHtml(user)}

        <br>

        เลขบิลเดิมพัน :
        ${escapeHtml(amount)}

        <br><br>

        เติมโบนัส :
        ${bonus.toLocaleString(
            "th-TH"
        )}
        บาท

    `;


    result14.innerHTML = `

        <strong>
            ชื่อโปรโมชั่น :
            ${escapeHtml(
                promotion
            )}
        </strong>

        <br>
    

        ๏ ผู้ใช้งาน :
        ${escapeHtml(user)}

        <br>

        ๏ เลขบิลเดิมพัน :
        ${escapeHtml(amount)}

        <br>

        ๏ เติมโบนัส :
        ${bonus.toLocaleString(
            "th-TH"
        )}
        บาท

        <br>

        ๏ ผู้เติมโบนัส :
        ${escapeHtml(
            localStorage.getItem(
                "Username"
            ) || "-"
        )}

    `;


    result15.innerHTML = `

        <strong>

            ${escapeHtml(
                promotion
            )}

            :

            ${escapeHtml(
                amount
            )}

            โบนัส :

            ${bonus.toLocaleString(
                "th-TH"
            )}

            บาท

        </strong>

    `;

}


// ===================================================
// COMMISSION
// ===================================================

const commissionProviders = {

คาสิโน: [
    "sexy",             // Live Casino
    "dg",               // Live Casino / Dream Gaming
    "pretty",           // Live Casino
    "wm",               // Live Casino
    "ag",               // Live Casino / Asia Gaming
    "allbet",           // Live Casino
    "evo",              // Live Casino / Evolution
    "evolution",        // Live Casino
    "pragmaticlive",    // Live Casino
    "sa",               // Live Casino / SA Gaming
    "bbin",             // Casino / Live Casino / Games
    "ae",               // Casino / Live Casino
    "asia",             // Live Casino / Asia Gaming
    "venus",            // Casino / Live Casino
    "oriental",         // Casino / Live Casino
    "wakanda",          // Live Casino
    "dreamgaming",      // Live Casino
    "playtech",         // Casino / Live Casino / Games
    "microgaming",      // Casino / Games
    "isoftbet",         // Casino / Games
    "skywind",          // Casino / Games
    "gameplay",         // Casino / Games
    "ezugi",            // Live Casino
    "vivogaming",       // Live Casino
    "betconstruct",     // Casino / Gaming
    "xtreme",           // Casino / Live Casino
    "royal",             // Casino / Live Casino
    "naga"              // Casino / Live Casino
],

เกม: [
    "pg",               // Slot / RNG
    "pgsoft",           // Slot
    "pragmatic",        // Slot / RNG
    "joker",            // Slot / Casino Games
    "jili",              // Slot / Casino Games
    "cq9",               // Slot / Casino Games
    "nolimit",           // Slot
    "habanero",          // Slot / Casino Games
    "redtiger",          // Slot
    "netent",            // Slot / Casino Games
    "playngo",           // Slot / Casino Games
    "booongo",           // Slot
    "fachai",            // Slot / Casino Games
    "gameart",           // Slot / Casino Games
    "spadegaming",       // Slot
    "ainsworth",         // Slot / Casino Games
    "quickspin",         // Slot
    "relax",             // Slot / Casino Games
    "yggdrasil",         // Slot
    "kalamba",           // Slot
    "evoplay",           // Slot / Casino Games
    "playstar",          // Slot / Casino Games
    "wazdan",            // Slot
    "slotmill",          // Slot
    "avatar",            // Casino Games / Slot
    "dragoon",            // Casino Games / Slot
    "kingmaker",          // Casino Games / Slot
    "nolimitcity",       // Slot
    "fg",                 // ต้องตรวจสอบ
    "microgame",          // Casino Games / Slot
    "pp",                 // Pragmatic Play / Slot
    "nextspin",           // Slot / Casino Games
    "jk",                 // ต้องตรวจสอบ
    "btgaming",           // Gaming / Casino Games
    "betgaming",          // Gaming / Casino Games
    "gw"                  // ต้องตรวจสอบ
],

กีฬา: [
    "sbo",               // Sportsbook
    "saba",              // Sportsbook
    "ibc",               // Sportsbook
    "bti",               // Sportsbook
    "sabasport",         // Sportsbook
    "newsportbook",      // Sportsbook
    "bet365",            // Sportsbook
    "188bet",            // Sportsbook
    "marathon",          // Sportsbook
    "cmd368",            // Sportsbook
    "tf",                // Sportsbook
    "maxbet",            // Sportsbook
    "pinnacle",           // Sportsbook
    "sbobet",             // Sportsbook
    "asianbookie",        // Sportsbook
    "betconstructsport",  // Sportsbook
    "ggbet",              // Sportsbook
    "ufabet",             // Sportsbook
    "thscore",            // Sports / Scores
    "muaypukyok"          // Sports / Muay Thai
],

หวย: [
    "yeekee",             // หวยยี่กี
    "hanoi",              // หวยฮานอย
    "lotto",              // Lottery
    "thai",               // หวยไทย
    "government",         // สลากกินแบ่งรัฐบาล
    "laos",                // หวยลาว
    "hanoy",               // หวยฮานอย
    "vip",                 // ต้องตรวจสอบ
    "หวยไทย",             // หวยไทย
    "หวยลาว",             // หวยลาว
    "หวยฮานอย",           // หวยฮานอย
    "mylotto99",           // Lottery
    "rbsevenlotto"         // Lottery
]

};


const providerMap = {};

const commissionExcludedProviders = new Set([
    "muaypukyok"
]);

const commission99AutoExcludedProviders = new Set([
    "muaypukyok",
    "newsportbook"
]);


for (
    const type in commissionProviders
) {

    commissionProviders[type]
        .forEach(
            function (name) {

                providerMap[
                    name
                        .toLowerCase()
                        .replace(
                            /[^a-z0-9]/g,
                            ""
                        )
                ] = type;

            }
        );

}


// ===================================================
// แปลงตัวเลข
// ===================================================

function number(v) {

    return Number(
        String(v)
            .replace(
                /,/g,
                ""
            )
    ) || 0;

}


// ===================================================
// คำนวณ COMMISSION
// ===================================================

function getDateInputValue(date) {

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


function getRangePresetDates(preset) {

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (preset === "thisWeek") {

        const start = new Date(today);
        const day = start.getDay();
        const diffToMonday = (day === 0 ? -6 : 1 - day);
        start.setDate(start.getDate() + diffToMonday);

        const end = new Date(today);

        return { start, end };

    }

    if (preset === "lastWeek") {

        const currentWeekStart = new Date(today);
        const day = currentWeekStart.getDay();
        const diffToMonday = (day === 0 ? -6 : 1 - day);
        currentWeekStart.setDate(currentWeekStart.getDate() + diffToMonday);

        const start = new Date(currentWeekStart);
        start.setDate(start.getDate() - 7);

        const end = new Date(start);
        end.setDate(start.getDate() + 6);

        return { start, end };

    }

    if (preset === "thisMonth") {

        const start = new Date(today.getFullYear(), today.getMonth(), 1);
        const end = new Date(today);

        return { start, end };

    }

    return null;

}


function applyDateRangePreset() {

    const preset = document.getElementById("dateRangePreset")?.value || "custom";
    const range = getRangePresetDates(preset);

    if (!range) {
        return;
    }

    const dateFields = [
        "startDate",
        "endDate",
        "lossStartDate",
        "lossEndDate",
        "lossWhiteStartDate",
        "lossWhiteEndDate"
    ];

    dateFields.forEach(function (fieldId) {
        const field = document.getElementById(fieldId);

        if (!field) {
            return;
        }

        if (fieldId.includes("Start") || fieldId === "startDate") {
            field.value = getDateInputValue(range.start);
        }
        else {
            field.value = getDateInputValue(range.end);
        }
    });

}


function toggleCommissionMode() {

    const mode =
        document.getElementById(
            "commissionMode"
        )?.value || "commission";


    const commissionTool =
        document.getElementById(
            "commissionTool"
        );

    const legacyCommissionTool =
        document.getElementById(
            "legacyCommissionTool"
        );

    const commission88Tool =
        document.getElementById(
            "commission88Tool"
        );

    const lossTool =
        document.getElementById(
            "lossTool"
        );

    const lossWhiteTool =
        document.getElementById(
            "lossWhiteTool"
        );

    const dateControlsCommission =
        document.getElementById(
            "dateControlsCommission"
        );

    const dateControlsLoss =
        document.getElementById(
            "dateControlsLoss"
        );

    const dateControlsLossWhite =
        document.getElementById(
            "dateControlsLossWhite"
        );

        const commissionModeLabel =
            document.querySelector(
                "#commissionMode"
            )?.closest(
                ".form-group"
            )?.querySelector(
                "label"
            );

        if (commissionModeLabel) {
            commissionModeLabel.textContent =
                mode === "loss"
                    ? "คำนวณยอดเสีย"
                    : mode === "commission88"
                        ? "คำนวณค่าคอม 88ALFA"
                        : "คำนวณค่าคอม";
        }

    if (commissionTool) {
        commissionTool.style.display =
            mode === "commission" || mode === "commission88" ? "block" : "none";
    }

    if (legacyCommissionTool) {
        legacyCommissionTool.style.display =
            mode === "commission" ? "block" : "none";
    }

    if (commission88Tool) {
        commission88Tool.style.display =
            mode === "commission88" ? "block" : "none";
    }

    if (lossTool) {
        lossTool.style.display =
            mode === "loss" ? "block" : "none";
    }

    if (lossWhiteTool) {
        lossWhiteTool.style.display =
            mode === "lossWhite" ? "block" : "none";
    }

    if (dateControlsCommission) {
        dateControlsCommission.style.display =
            mode === "commission" || mode === "commission88" ? "block" : "none";
    }

    if (dateControlsLoss) {
        dateControlsLoss.style.display =
            mode === "loss" ? "block" : "none";
    }

    if (dateControlsLossWhite) {
        dateControlsLossWhite.style.display =
            mode === "lossWhite" ? "block" : "none";
    }

}


// ===================================================
// จัดตำแหน่งกล่อง COMMISSION
// ช่วงเวลาอยู่ต่อจากตัวเลือก และช่องกรอกอยู่ฝั่งขวา
// ===================================================

function arrangeCommissionLayout() {

    const commissionCard =
        document.querySelector(
            "#COMMISSION .card"
        );

    const resultBox =
        document.querySelector(
            "#COMMISSION .result-box"
        );

    const modeGroup =
        document.getElementById(
            "commissionMode"
        )?.closest(
            ".form-group"
        );

    const dateGroup =
        document.getElementById(
            "dateRangePreset"
        )?.closest(
            ".form-group"
        );

    const dateCommission =
        document.getElementById(
            "dateControlsCommission"
        );

    const dateLoss =
        document.getElementById(
            "dateControlsLoss"
        );

    const commissionTool =
        document.getElementById(
            "commissionTool"
        );

    const lossTool =
        document.getElementById(
            "lossTool"
        );

    const dataLabel =
        document.querySelector(
            "#commissionData"
        )?.previousElementSibling;

    const commissionData =
        document.getElementById(
            "commissionData"
        );

    const actions =
        commissionData?.nextElementSibling;

    if (
        !commissionCard ||
        !resultBox ||
        !modeGroup ||
        !dateGroup ||
        !dateCommission ||
        !dateLoss ||
        !commissionTool ||
        !lossTool ||
        !dataLabel ||
        !commissionData ||
        !actions ||
        commissionCard.dataset.layoutReady === "true"
    ) {
        return;
    }

    modeGroup.after(
        dateGroup,
        dateCommission,
        dateLoss
    );

    [
        commissionTool,
        lossTool,
        dataLabel,
        commissionData,
        actions
    ].forEach(function (element) {
        resultBox.insertBefore(
            element,
            document.getElementById(
                "commissionResult"
            )
        );
    });

    commissionCard.dataset.layoutReady = "true";

}


function calculateCommission() {

    const mode =
        document.getElementById(
            "commissionMode"
        )?.value || "commission";


    const data =
        document.getElementById(
            "commissionData"
        );


    if (!data) {

        return;

    }

    // คืนรูปแบบข้อมูลตัวอย่างให้เป็น 4 บรรทัดต่อหนึ่งผู้ให้บริการ
    if (data.value.trim() === "btgaming 359680 359680 -14296") {
        data.value = [
            "btgaming", "359680", "359680", "-14296", "",
            "pg", "520000", "500000", "-10000", "",
            "sbo", "800000", "790000", "15000", "",
            "yeekee", "50000", "45000", "-2000"
        ].join("\n");
    }


    const lines =
        data.value
            .split("\n")
            .map(
                function (x) {

                    return x.trim();

                }
            )
            .filter(
                function (x) {

                    return x;

                }
            );


    const result = {

        คาสิโน: {
            bet: 0,
            turn: 0,
            pl: 0
        },

        เกม: {
            bet: 0,
            turn: 0,
            pl: 0
        },

        กีฬา: {
            bet: 0,
            turn: 0,
            pl: 0
        },

        หวย: {
            bet: 0,
            turn: 0,
            pl: 0
        }

    };


    const unknownProviders = [];


    for (
        let i = 0;
        i < lines.length;
        i += 4
    ) {

        if (!lines[i]) {

            continue;

        }


        const name =
            lines[i]
                .toLowerCase()
                .trim()
                .replace(
                    /[^a-z0-9]/g,
                    ""
                );


        const type =
            providerMap[name];


        if (!type) {

            unknownProviders.push(
                lines[i]
            );

            continue;

        }

        if (
            mode === "commission" &&
            commission99AutoExcludedProviders.has(name)
        ) {
            continue;
        }

        if (
            mode === "commission88" &&
            commissionExcludedProviders.has(name)
        ) {
            continue;
        }


        result[type].bet +=
            number(
                lines[i + 1]
            );


        result[type].turn +=
            number(
                lines[i + 2]
            );


        result[type].pl +=
            number(
                lines[i + 3]
            );

    }


    let html = `

        <h3 style="margin-bottom:5px;">
            จากการตรวจสอบรายการเดิมพัน
        </h3>

        <div>

            วันที่

            ${formatDate(
                document.getElementById(
                    mode === "loss"
                        ? "lossStartDate"
                        : mode === "lossWhite"
                            ? "lossWhiteStartDate"
                            : "startDate"
                )?.value
            )}

            -

            ${formatDate(
                document.getElementById(
                    mode === "loss"
                        ? "lossEndDate"
                        : mode === "lossWhite"
                            ? "lossWhiteEndDate"
                            : "endDate"
                )?.value
            )}

        </div>

        <br>

    `;


    if (mode === "loss" || mode === "lossWhite") {

        const lossTypes =
            mode === "lossWhite"
                ? Object.keys(result)
                : Object.keys(result).filter(function (type) {
                    return type !== "หวย";
                });

        const lossTotals = {};

        lossTypes.forEach(function (type) {
            lossTotals[type] = result[type].pl;
        });

        let total = 0;

        for (const type of Object.keys(lossTotals)) {
            const totalPl = lossTotals[type];

            if (totalPl >= 0) {
                continue;
            }

            const loss = Math.abs(totalPl);
            const rate =
                mode === "lossWhite"
                    ? (loss >= 10000 ? 5 : loss >= 5000 ? 3 : 0)
                    : (loss >= 10001 ? 5 : loss >= 100 ? 3 : 0);

            if (rate === 0) {
                continue;
            }

            const com = Math.floor(loss * rate / 100);

            if (com <= 0) {
                continue;
            }

            total += com;

            html += `

                <div>

                    ยอดเสีย${type}

                    ${Math.abs(totalPl).toLocaleString()}

                    x

                    ${rate}%

                    =

                    ${com.toLocaleString()}
                    บาท

                </div>

            `;
        }

        if (total === 0) {
            html += `

        <h3 style="margin-bottom:5px;">
            ไม่พบยอดเสียในหมวดที่มีค่าใช้คำนวณ
        </h3>
            `;
        }
        else {
            html += `

                <div>

                    <b>

                        ยอดเสียรวม

                        ${total.toLocaleString()}
                        บาท

                    </b>

                </div>

            `;
        }

    }
    else if (mode === "commission88") {

        const selectedRate =
            number(
                document.getElementById("commission88Rate")?.value || 0.2
            );

        const percent =
            selectedRate === 0.2
                ? {
                    เกม: 0.1,
                    คาสิโน: 0.2,
                    กีฬา: 0.3
                }
                : {
                    เกม: selectedRate,
                    คาสิโน: selectedRate,
                    กีฬา: selectedRate
                };

        let total = 0;

        for (const type of ["เกม", "คาสิโน", "กีฬา"]) {
            const x = result[type];
            const rate = percent[type];
            const com = Math.floor(x.turn * rate / 100);

            if (com <= 0) {
                continue;
            }

            total += com;

            html += `

                <div>

                    เทิร์น${type}

                    ${x.turn.toLocaleString()}

                    x

                    ${rate}%

                    =

                    ${com.toLocaleString()}
                    บาท

                </div>

            `;
        }


        if (total === 0) {

            html += `

                <h3>
                    ไม่พบรายการเดิมพันที่เข้าเงื่อนไข
                <br>ในสัปดาห์นี้ จึงไม่มียอดคืนค่าคอมนะคะ

                </h3>

            `;

        }

        else {

            html += `

                <div>

                    <b>

                        ยอดค่าคอม 88ALFA รวม

                        ${total.toLocaleString()}
                        บาท

                    </b>

                </div>

            `;

        }

    }

    else {

        const selectedRate = number(document.getElementById("casino").value);
        const percent = {
            คาสิโน: selectedRate,
            กีฬา: selectedRate === 0.2 ? 0.3 : selectedRate
        };

        let total = 0;


        for (const type of ["คาสิโน", "กีฬา"]) {

            const x =
                result[type];


            const com =
                Math.floor(
                    x.turn *
                    percent[type] /
                    100
                );


            if (com <= 0) {

                continue;

            }


            total += com;


            html += `

                <div>

                    เทิร์น${type}

                    ${x.turn.toLocaleString()}

                    x

                    ${percent[type]}%

                    =

                    ${com.toLocaleString()}
                    บาท

                </div>

            `;

        }


        if (total === 0) {

            html += `

                <h3>
                    ไม่พบรายการเดิมพันที่เข้าเงื่อนไข
                <br>ในสัปดาห์นี้ จึงไม่มียอดคืนค่าคอมนะคะ

                </h3>

            `;

        }

        else {

            html += `

                <div>

                    <b>

                        ยอดค่าคอมรวม

                        ${total.toLocaleString()}
                        บาท

                    </b>

                </div>

            `;

        }

    }


    if (
        unknownProviders.length > 0
    ) {

        html += `

            <br>

            <h3>
                ค่ายที่ไม่รู้จัก
            </h3>

            ${unknownProviders
                .map(
                    function (x) {

                        return `

                            <div>
                                ❌
                                ${escapeHtml(x)}
                                : ไม่รู้จัก
                            </div>

                        `;

                    }
                )
                .join("")
            }

        `;

    }


    const box =
        document.getElementById(
            "commissionResult"
        );


    if (box) {

        box.innerHTML =
            html;


        box.style.display =
            "block";

    }

}


// ===================================================
// ล้าง COMMISSION
// ===================================================

function clearCommission() {

    const data =
        document.getElementById(
            "commissionData"
        );


    const result =
        document.getElementById(
            "commissionResult"
        );


    if (data) {

        data.value =
            "";

    }


    if (result) {

        result.innerHTML =
            "";


        result.style.display =
            "none";

    }

}


// ===================================================
// USERNAME
// จำชื่อพนักงาน
// ===================================================

const usernameInput =
    document.getElementById(
        "Username"
    );


if (usernameInput) {

    usernameInput.value =
        localStorage.getItem(
            "Username"
        ) || "";


    usernameInput.addEventListener(
        "input",
        function () {

            localStorage.setItem(
                "Username",
                this.value
            );

        }
    );

}


// ===================================================
// แปลงวันที่
// ===================================================

function formatDate(date) {

    if (!date) {

        return "-";

    }


    const parts =
        date.split("-");


    if (
        parts.length !== 3
    ) {

        return date;

    }


    return (
        parts[2] +
        "/" +
        parts[1] +
        "/" +
        parts[0]
    );

}


// ===================================================
// ป้องกัน HTML
// ===================================================

function escapeHtml(value) {

    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


// ===================================================
// ป้องกัน URL
// ===================================================

function escapeAttribute(value) {

    return String(value)
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


// ===================================================
// เริ่มต้นระบบ BRAKE
// ===================================================

if (brakeImage) {

    brakeImage.src =
        "images/default.jpg";


    brakeImage.onerror =
        function () {

            if (
                this.src.indexOf(
                    "default.jpg"
                ) === -1
            ) {

                this.src =
                    "images/default.jpg";

            }

        };

}


// ===================================================
// เริ่มต้นหน้าเว็บ
// ===================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const commissionMode =
            document.getElementById(
                "commissionMode"
            );

        if (commissionMode) {
            commissionMode.addEventListener(
                "change",
                toggleCommissionMode
            );
        }

        const dateRangePreset =
            document.getElementById(
                "dateRangePreset"
            );

        if (dateRangePreset) {
            dateRangePreset.addEventListener(
                "change",
                applyDateRangePreset
            );
        }

        const casinoRate = document.getElementById("casino");

        if (casinoRate) {
            casinoRate.addEventListener(
                "change",
                calculateCommission
            );
        }

        const commission88Rate = document.getElementById("commission88Rate");

        if (commission88Rate) {
            commission88Rate.addEventListener(
                "change",
                calculateCommission
            );
        }

        arrangeCommissionLayout();
        toggleCommissionMode();
        applyDateRangePreset();

        // -------------------------------------------------
        // LINK WEB
        // -------------------------------------------------
        if (gameLink && canvas) {
            drawImage();
        }

        // -------------------------------------------------
        // BRAKE
        // -------------------------------------------------
        if (brakeImage && brakeTime) {
            updateBrakeImage();
        }

        // -------------------------------------------------
        // คำนวณเวลา
        // -------------------------------------------------
        if (brakeStartTime && brakeTimeSelect && brakeEndTime) {
            calculateBrakeTime();
        }

        // -------------------------------------------------
        // ⭐ ตั้งสี Active ตามหน้าปัจจุบัน
        // -------------------------------------------------
        const currentPage =
            window.location.hash.slice(1) ||
            document.body.getAttribute("data-page") ||
            "webPage";

        if (currentPage) {
            showPage(currentPage);
        }

    }
);
