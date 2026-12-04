var allProducts = {
    beautyProducts: {
        skinCare: {
            garnier: {
                cream: {
                    name: "Bright Complete",
                    description: "Garnier’s best-known skin cream in Pakistan is Garnier Bright Complete Vitamin C Serum Cream (often sold with SPF 36 or SPF 40)",
                    src: "https://www.catchnpack.pk/wp-content/uploads/2023/03/Garnier-Bright-Complete-Vitamin-C-Serum-Cream-UV-45gms.jpg",
                    price: 1000
                },
                sunscreen: {
                    name: "Invisible Serum Sunscreen",
                    description: "Lightweight serum-style formula designed to blend without a heavy feel.",
                    src: "https://rukminim3.flixcart.com/image/480/640/xif0q/sunscreen/w/a/z/-original-imah6zrs3y53w7ja.jpeg?q=90",
                    price: 1500
                },
                serum: {
                    name: "Vitamin C Serum",
                    description: "Fades dark spots and acne marks in as fast as 3 days. With the power of 30x vitamin C, skin looks visibly brighter with regular use.",
                    src: "https://enemmall.com/cdn/shop/files/3311494_a278ac18-20f2-4be6-bb4d-5f97cfc3177b_1800x1800.jpg?v=1757331042",
                    price: 800
                },
            },
            loreal: {
                cream: {
                    name: "Revitalift Classic",
                    description: "LOreal Paris ® Revitalift Day Cream is enriched with Advanced Pro-Retinol, a powerful anti-wrinkle ingredient, known to stimulate skin cell renewal for a deep anti-ageing action.",
                    src: "https://cozmetica.pk/cdn/shop/files/RevitaliftNightWebp.webp?v=1752734514",
                    price: 2000
                },
                sunscreen: {
                    name: "Daily Invisible Fluid",
                    description: "L'Oréal Paris Men Expert Daily Invisible Fluid SPF50+ 50ml is an ultra-light sunscreen that hydrates, protects, and refreshes the skin while preventing signs of fatigue.",
                    src: "https://www.caretobeauty.com/cdn-cgi/image/width=1600,height=1600,f=auto/media/catalog/product//l/-/l-oreal-paris-men-expert-daily-invisible-fluid-spf50-50ml.jpg",
                    price: 3000
                },
                serum: {
                    name: "Revitalift Hyaluronic Acid Serum",
                    description: "The L'Oréal Paris Hyaluronic Acid (HA) 1.5% hyaluron serum: Our highest concentration* of Hyaluronic Acid serum.",
                    src: "https://beautypouch.pk/cdn/shop/files/loreal-paris-revitalift-1-5-percent-hyaluronic-acid-serum.png?v=1794996044",
                    price: 2000
                },
            },
            "saeed ghani": {
                cream: {
                    name: "Oil-Free Moisturizing Cream",
                    description: "Moisturize every day with our fast-absorbing yet lightweight, non-greasy & nourishing Daily Moisturizing Cream for Face, Body & Hands.",
                    src: "https://saeedghani.pk/cdn/shop/files/0053_Face_creams_copy_3_1024x1024.jpg?v=1791973994",
                    price: 800
                },
                sunscreen: {
                    name: "Daily Defense Invisible Sunscreen",
                    description: "Meet your ultimate everyday sun protection in a feather-light serum texture. The Daily Defense Sunscreen Super Serum SPF 60 is designed for high UV defense",
                    src: "https://saeedghani.pk/cdn/shop/files/0023_Sunscreen_60_60ml_1024x1024.jpg?v=1791973993",
                    price: 1000
                },
                serum: {
                    name: "Pimple Clear Super Serum",
                    description: "Unveil the power of clear skin with our anti-acne and pimple clear Tea Tree and Neem Super Serum, boosted with Niacinamide.",
                    src: "https://saeedghani.pk/cdn/shop/files/0006_Tea_Tree_1024x1024.jpg?v=1791973993",
                    price: 1500
                },
            },
        },
        hairCare: {
            loreal: {
                shampoo: {
                    name: "L'Oréal Paris Elvive",
                    description: "L'Oréal Paris Elvive Hydra Hyaluronic Shampoo is the answer to return dehydrated and dull hair a bouncy and plumped look. ",
                    src: "https://www.caretobeauty.com/cdn-cgi/image/width=1600,height=1600,f=auto/media/catalog/product//l/-/l-oreal-paris-elvive-hydra-hyaluronic-shampoo-690ml_3_1.jpg",
                    price: "2500",
                },
                conditioner: {
                    name: "L'Oréal Paris Elvive Hydra",
                    description: "L'Oréal Paris Elvive Hydra [Hyaluronic] Conditioner resorts to the well-known benefits of Hyaluronic Acid to ensure optimal levels of hydration for longer.",
                    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbm7E_gjJBuB1CWrhp77-DN55N3vmSRn_jJc2fmuO_n11Kljk8UjObeMrB&s=10",
                    price: "2400",
                },
                mask: {
                    name: "Hair Mask with Hyaluronic Acid",
                    description: "L'Oreal Elvive Hydra Hyaluronic Hair Mask with Hyaluronic Acid",
                    src: "https://images.asos-media.com/products/loreal-elvive-hydra-hyaluronic-hair-mask-with-hyaluronic-acid/203038768-1-nocolour?$n_640w$&wid=513&fit=constrain",
                    price: "5000",
                },
            },
            sunsilk: {
                shampoo: {
                    name: "SUNSILK SHAMPOO SMOOTH ",
                    description: "Sunsilk Smooth & Manageable Shampoo 160ml is an everyday hair-care shampoo designed to cleanse the hair while helping make it feel softer, smoother and easier",
                    src: "https://cdn.shopify.com/s/files/1/0592/3766/2777/files/8851932355001.gif?v=1761366549",
                    price: "700",
                },
                conditioner: {
                    name: "Sunsilk Smooth & Manageable",
                    description: "Sunsilk Smooth & Manageable Hair Conditioner tames frizz and nourishes with argan oil, raspberry, protein, and vitamin C",
                    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1UQkyJP3mb-pJhAbo4cTrquRkCSaNpnHlxNkr7FH1wZAoiosMcdGdaCJz&s=10",
                    price: "1100",
                },
                mask: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            "saeed ghani": {
                shampoo: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                oil: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                hairMehndi: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
        },
        makeUp: {
            maybelline: {
                foundation: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                concealer: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                lipstick: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            "st london": {
                foundation: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                concealer: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                lipstick: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            "sweet touch": {
                foundation: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                concealer: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                lipstick: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
        },
    },
    babyProducts: {
        skinCare: {
            nexton: {
                lotion: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                cleansers: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                rashCare: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            mothercare: {
                lotion: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                cleansers: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                rashCare: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            jhonsons: {
                lotion: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                cleansers: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                rashCare: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
        },
        hairCare: {
            nexton: {
                shampoo: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                oil: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                conditioners: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            mothercare: {
                shampoo: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",

                },
                oil: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                conditioners: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            jhonsons: {
                shampoo: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                oil: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                conditioners: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
        },
        diapers: {
            pampers: {
                diaperPants: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                tapeStyle: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                wipes: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            canbebe: {
                diaperPants: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                tapeStyle: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                wipes: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            molfix: {
                diaperPants: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                tapeStyle: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                wipes: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
        },
    },
    clothing: {
        men: {
            "junaid jamshed": {
                shalwarKurta: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                waistCoat: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                unstitched: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            outfitters: {
                sweaters: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                tShirts: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                shirts: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },

            },
            diners: {
                sweaters: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                tShirts: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                shirts: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
        },
        women: {
            "junaid jamshed": {
                festive: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                rtw: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                unstitched: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            outfitters: {
                coOrds: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                jeans: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                shirts: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            diners: {
                coOrds: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                jeans: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                shirts: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
        },
        kids: {
            "junaid jamshed": {
                girlsWear: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                boysWear: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            outfitters: {
                girlsWear: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                boysWear: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            diners: {
                girlsWear: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                boysWear: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
        },
    },
    healthCare: {
        otc: {
            abbott: {
                painKiller: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                flu: {},
                allergy: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            haleon: {
                painKiller: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                flu: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                allergy: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            Pfizer: {
                painKiller: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                flu: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                allergy: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
        },
        steoids: {
            "Martin Dow": {
                Corticosteroids: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                Hormone: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                Anabolic: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            Genix: {
                Corticosteroids: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                Hormone: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                Anabolic: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            Saffron: {
                Corticosteroids: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                Hormone: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                Anabolic: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
        },
        nonSteroids: {
            Brookes: {
                Propionic: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                Salicylates: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                Fenamates: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            "Martin Dow": {
                Propionic: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                Salicylates: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                Fenamates: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
            Amros: {
                Propionic: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                Salicylates: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
                Fenamates: {
                    name: "",
                    description: "",
                    src: "",
                    price: "",
                },
            },
        },
    },
}



var productContainer = document.getElementById("productContainer")
for (products in allProducts) {
    for (categories in allProducts[products]) {
        for (brands in allProducts[products][categories]) {
            for (items in allProducts[products][categories][brands]) {
                var card = allProducts[products][categories][brands][items]
                productContainer.innerHTML += `
                <div class="col">
                <div class="card h-100" style="width: 18rem;">
                 <img src="${card.src}" class="card-img-top" alt="..." height="300" width="100">
                 <div class="card-body">
                   <h5 class="card-title">${card.name}</h5>
                   <p class="card-text">${card.description}</p>
                   <p class="card-text"><small class="text-body-secondary">Price: Rs. ${card.price}/-</small></p>
                   <a href="#" class="btn btn-primary">Add to cart</a>
                </div>
                </div>
                </div>`
            }
        }
    }
}


var productMenu = document.getElementById("productMenu")
var categoryMenu = document.getElementById("categoryMenu")
productMenu.innerHTML = ` <option selected disabled hidden>Select Product</option>
`
for(products in allProducts){
    productMenu.innerHTML += `
    <option value="${products}">${products}</option>
    `
}
function productChange(){
    productContainer.innerHTML=""
    categoryMenu.innerHTML=`
    <option selected disabled hidden>Select Category</option>
    `
    for(var categories in allProducts[productMenu.value]){
        categoryMenu.innerHTML +=`
        <option value="${categories}">${categories}</option>
        `
        for (brands in allProducts[productMenu.value][categories]) {
            for (items in allProducts[productMenu.value][categories][brands]) {
                var card = allProducts[productMenu.value][categories][brands][items]
                productContainer.innerHTML += `
                <div class="col">
                <div class="card h-100" style="width: 18rem;">
                 <img src="${card.src}" class="card-img-top" alt="..." height="300" width="100">
                 <div class="card-body">
                   <h5 class="card-title">${card.name}</h5>
                   <p class="card-text">${card.description}</p>
                   <p class="card-text"><small class="text-body-secondary">Price: Rs. ${card.price}/-</small></p>
                   <a href="#" class="btn btn-primary">Add to cart</a>
                </div>
                </div>
                </div>`
            }
        }
    }

}