var allProducts = {
    beautyProducts:{
        skinCare:{
            garnier:{
                cream:{
                    name:"Bright Complete",
                    description:"Garnier’s best-known skin cream in Pakistan is Garnier Bright Complete Vitamin C Serum Cream (often sold with SPF 36 or SPF 40)",
                    src:"https://www.catchnpack.pk/wp-content/uploads/2023/03/Garnier-Bright-Complete-Vitamin-C-Serum-Cream-UV-45gms.jpg",
                    price:1000
                },
                sunscreen:{
                    name:"Invisible Serum Sunscreen",
                    description:"Lightweight serum-style formula designed to blend without a heavy feel.",
                    src:"https://rukminim3.flixcart.com/image/480/640/xif0q/sunscreen/w/a/z/-original-imah6zrs3y53w7ja.jpeg?q=90",
                    price:1500
                },
                serum:{
                    name:"Vitamin C Serum",
                    description:"Fades dark spots and acne marks in as fast as 3 days. With the power of 30x vitamin C, skin looks visibly brighter with regular use.",
                    src:"https://enemmall.com/cdn/shop/files/3311494_a278ac18-20f2-4be6-bb4d-5f97cfc3177b_1800x1800.jpg?v=1757331042",
                    price:800
                },
            },
            loreal:{
                cream:{
                    name:"Revitalift Classic",
                    description:"LOreal Paris ® Revitalift Day Cream is enriched with Advanced Pro-Retinol, a powerful anti-wrinkle ingredient, known to stimulate skin cell renewal for a deep anti-ageing action.",
                    src:"https://cozmetica.pk/cdn/shop/files/RevitaliftNightWebp.webp?v=1752734514",
                    price:2000
                },
                sunscreen:{
                    name:"Daily Invisible Fluid",
                    description:"L'Oréal Paris Men Expert Daily Invisible Fluid SPF50+ 50ml is an ultra-light sunscreen that hydrates, protects, and refreshes the skin while preventing signs of fatigue.",
                    src:"https://www.caretobeauty.com/cdn-cgi/image/width=1600,height=1600,f=auto/media/catalog/product//l/-/l-oreal-paris-men-expert-daily-invisible-fluid-spf50-50ml.jpg",
                    price:3000
                },
                serum:{
                    name:"Revitalift Hyaluronic Acid Serum",
                    description:"The L'Oréal Paris Hyaluronic Acid (HA) 1.5% hyaluron serum: Our highest concentration* of Hyaluronic Acid serum.",
                    src:"https://beautypouch.pk/cdn/shop/files/loreal-paris-revitalift-1-5-percent-hyaluronic-acid-serum.png?v=1794996044",
                    price:2000
                },
            },
            "saeed ghani":{
                cream:{
                    name:"Oil-Free Moisturizing Cream",
                    description:"Moisturize every day with our fast-absorbing yet lightweight, non-greasy & nourishing Daily Moisturizing Cream for Face, Body & Hands.",
                    src:"https://saeedghani.pk/cdn/shop/files/0053_Face_creams_copy_3_1024x1024.jpg?v=1791973994",
                    price:800
                },
                sunscreen:{
                    name:"Daily Defense Invisible Sunscreen",
                    description:"Meet your ultimate everyday sun protection in a feather-light serum texture. The Daily Defense Sunscreen Super Serum SPF 60 is designed for high UV defense",
                    src:"https://saeedghani.pk/cdn/shop/files/0023_Sunscreen_60_60ml_1024x1024.jpg?v=1791973993",
                    price:1000
                },
                serum:{
                    name:"Pimple Clear Super Serum",
                    description:"Unveil the power of clear skin with our anti-acne and pimple clear Tea Tree and Neem Super Serum, boosted with Niacinamide.",
                    src:"https://saeedghani.pk/cdn/shop/files/0006_Tea_Tree_1024x1024.jpg?v=1791973993",
                    price:1500
                },
            },
        },
        hairCare:{
            loreal:{
                shampoo:{},
                conditioner:{},
                mask:{},
            },
            sunsilk:{
                shampoo:{},
                conditioner:{},
                mask:{},
            },
            "saeed ghani":{
                shampoo:{},
                oil:{},
                hairMehndi:{},
            },
        },
        makeUp:{
            maybelline:{
                foundation:{},
                concealer:{},
                lipstick:{},
            },
            "st london":{
                foundation:{},
                concealer:{},
                lipstick:{},
            },
            "sweet touch":{
                foundation:{},
                concealer:{},
                lipstick:{},
            },
        },
    },
    babyProducts:{
        skinCare:{
            nexton:{
                lotion:{},
                cleansers:{},
                rashCare:{},
            },
            mothercare:{
                lotion:{},
                cleansers:{},
                rashCare:{},
            },
            jhonsons:{
                lotion:{},
                cleansers:{},
                rashCare:{},
            },
        },
        hairCare:{
            nexton:{
                shampoo:{},
                oil:{},
                conditioners:{},
            },
            mothercare:{
                shampoo:{},
                oil:{},
                conditioners:{},
            },
            jhonsons:{
                shampoo:{},
                oil:{},
                conditioners:{},
            },
        },
        diapers:{
            pampers:{
                diaperPants:{},
                tapeStyle:{},
                wipes:{},
            },
            canbebe:{
                diaperPants:{},
                tapeStyle:{},
                wipes:{},
            },
            molfix:{
                diaperPants:{},
                tapeStyle:{},
                wipes:{},
            },
        },
    },
    clothing:{
        men:{
            "junaid jamshed":{
                shalwarKurta:{},
                waistCoat:{},
                unstitched:{},
            },
            outfitters:{
                sweaters:{},
                tShirts:{},
                shirts:{},

            },
            diners:{
                sweaters:{},
                tShirts:{},
                shirts:{},
            },
        },
        women:{
            "junaid jamshed":{
                festive:{},
                rtw:{},
                unstitched:{},
            },
            outfitters:{
                coOrds:{},
                jeans:{},
                shirts:{},
            },
            diners:{
                coOrds:{},
                jeans:{},
                shirts:{},
            },
        },
        kids:{
            "junaid jamshed":{
                girlsWear:{},
                boysWear:{},
            },
            outfitters:{
                girlsWear:{},
                boysWear:{},
            },
            diners:{
                girlsWear:{},
                boysWear:{},
            },
        },
    },
    healthCare:{
        otc:{
            abbott:{
                painKiller:{},
                flu:{},
                allergy:{},
            },
            haleon:{
                painKiller:{},
                flu:{},
                allergy:{},
            },
            Pfizer:{
                painKiller:{},
                flu:{},
                allergy:{},
            },
        },
        steoids:{
            "Martin Dow":{
                Corticosteroids:{},
                Hormone:{},
                Anabolic:{},
            },
            Genix:{
                Corticosteroids:{},
                Hormone:{},
                Anabolic:{},
            },
            Saffron:{
                Corticosteroids:{},
                Hormone:{},
                Anabolic:{},
            }, 
        },
        nonSteroids:{
            Brookes:{
                Propionic:{},
                Salicylates:{},
                Fenamates:{},
            },
            "Martin Dow":{
                Propionic:{},
                Salicylates:{},
                Fenamates:{},
            },
            Amros:{
                Propionic:{},
                Salicylates:{},
                Fenamates:{},
            },
        },
    },
}

