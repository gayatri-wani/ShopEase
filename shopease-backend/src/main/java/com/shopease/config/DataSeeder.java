package com.shopease.config;

import com.shopease.model.Product;
import com.shopease.model.User;
import com.shopease.repository.ProductRepository;
import com.shopease.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired private ProductRepository productRepository;
    @Autowired private UserRepository    userRepository;

    @Override
    public void run(String... args) {
        seedUsers();
        seedProducts();
    }

    private void seedUsers() {
        if (userRepository.count() > 0) return;
        userRepository.saveAll(Arrays.asList(
            User.builder().username("admin").password("admin123").email("admin@shopease.com").role("admin").status("Active").joinedDate("2024-01-01").build(),
            User.builder().username("user").password("user123").email("user@shopease.com").role("user").status("Active").joinedDate("2024-02-15").build(),
            User.builder().username("priya").password("priya123").email("priya@gmail.com").role("user").status("Active").joinedDate("2024-03-10").build(),
            User.builder().username("rahul").password("rahul123").email("rahul@gmail.com").role("user").status("Inactive").joinedDate("2024-04-22").build(),
            User.builder().username("sneha").password("sneha123").email("sneha@gmail.com").role("user").status("Active").joinedDate("2024-05-05").build()
        ));
        System.out.println("✅ Users seeded");
    }

    private void seedProducts() {
        if (productRepository.count() > 0) return;
        List<Product> products = Arrays.asList(
            // WOMEN'S CLOTHING
            Product.builder().name("Manipuri Saree").price(2799.0).category("Women's Clothing").imagePath("/images/MAnipuri Saree.jpg").status("Active").build(),
            Product.builder().name("Cord Set").price(1899.0).category("Women's Clothing").imagePath("/images/women_cordset.jpg").status("Active").build(),
            Product.builder().name("White Frock").price(1599.0).category("Women's Clothing").imagePath("/images/women_whiteFrock.jpg").status("Active").build(),
            Product.builder().name("Frock").price(1299.0).category("Women's Clothing").imagePath("/images/women_frock.jpg").status("Active").build(),
            Product.builder().name("Short Skirt").price(999.0).category("Women's Clothing").imagePath("/images/short_skirt.jpg").status("Active").build(),
            Product.builder().name("Yellow Kurta").price(1199.0).category("Women's Clothing").imagePath("/images/Women Yellow Kurta.jpg").status("Active").build(),
            Product.builder().name("Shirt").price(899.0).category("Women's Clothing").imagePath("/images/women_shirt.jpg").status("Active").build(),
            Product.builder().name("Black T-Shirt").price(699.0).category("Women's Clothing").imagePath("/images/Black-Tshirt.jpg").status("Active").build(),
            Product.builder().name("White Long Dress").price(2299.0).category("Women's Clothing").imagePath("/images/Women white LongDress.jpg").status("Active").build(),
            Product.builder().name("Saree").price(3499.0).category("Women's Clothing").imagePath("/images/women_saree.jpg").status("Active").build(),
            Product.builder().name("Two Piece").price(1799.0).category("Women's Clothing").imagePath("/images/women_twopiece.jpg").status("Active").build(),
            Product.builder().name("White Pullover").price(1499.0).category("Women's Clothing").imagePath("/images/white_pullover.jpg").status("Active").build(),
            Product.builder().name("Ripped Jeans").price(1999.0).category("Women's Clothing").imagePath("/images/Women_Ripped Jeans.jpg").status("Active").build(),
            Product.builder().name("Purple Top").price(799.0).category("Women's Clothing").imagePath("/images/Women Purple Top.jpg").status("Active").build(),
            Product.builder().name("Pink Cord Set").price(1699.0).category("Women's Clothing").imagePath("/images/women Pink Cordset.jpg").status("Active").build(),
            Product.builder().name("Bodycon Dress").price(1599.0).category("Women's Clothing").imagePath("/images/women_bodycon_dress.jpg").status("Active").build(),
            Product.builder().name("Ethnic Wear").price(2199.0).category("Women's Clothing").imagePath("/images/Women_EthnicWear.jpg").status("Active").build(),
            Product.builder().name("Jeans").price(1899.0).category("Women's Clothing").imagePath("/images/women_jeans.jpg").status("Active").build(),
            Product.builder().name("Yellow Party Wear").price(2599.0).category("Women's Clothing").imagePath("/images/Yellow Party Wear.jpg").status("Active").build(),
            Product.builder().name("Sweater").price(1399.0).category("Women's Clothing").imagePath("/images/Women_Sweater.jpg").status("Active").build(),
            Product.builder().name("Black Trouser").price(1199.0).category("Women's Clothing").imagePath("/images/Women_BlackTrouser.jpg").status("Active").build(),
            Product.builder().name("Poncho").price(1299.0).category("Women's Clothing").imagePath("/images/women_poncho.jpg").status("Active").build(),
            Product.builder().name("Long Skirt").price(1099.0).category("Women's Clothing").imagePath("/images/long_skirt.jpg").status("Active").build(),
            Product.builder().name("White Tee").price(599.0).category("Women's Clothing").imagePath("/images/white_tee.jpg").status("Active").build(),
            Product.builder().name("Leather Jacket").price(3999.0).category("Women's Clothing").imagePath("/images/leather jacket.jpg").status("Active").build(),
            Product.builder().name("Gown").price(2899.0).category("Women's Clothing").imagePath("/images/women_gown.jpg").status("Active").build(),
            Product.builder().name("Party Wear").price(2499.0).category("Women's Clothing").imagePath("/images/women_partyWear.jpg").status("Active").build(),
            // MEN'S CLOTHING
            Product.builder().name("Leaf Print Shirt").price(1099.0).category("Men's Clothing").imagePath("/images/Men_LeafPrintShirt.jpg").status("Active").build(),
            Product.builder().name("Grey Formal Suit").price(5999.0).category("Men's Clothing").imagePath("/images/Men Grey Formal Suit.jpg").status("Active").build(),
            Product.builder().name("Ethnic Wear").price(2199.0).category("Men's Clothing").imagePath("/images/Men EthnicWear.jpg").status("Active").build(),
            Product.builder().name("Casual Shirt").price(999.0).category("Men's Clothing").imagePath("/images/Men_casual Shirt.jpg").status("Active").build(),
            Product.builder().name("Grey Coat").price(4499.0).category("Men's Clothing").imagePath("/images/Grey Coat.jpg").status("Active").build(),
            Product.builder().name("Black Party Suit").price(6499.0).category("Men's Clothing").imagePath("/images/Men Black Party Suit.jpg").status("Active").build(),
            Product.builder().name("Box Print Shirt").price(1199.0).category("Men's Clothing").imagePath("/images/Box Print Shirt.jpg").status("Active").build(),
            Product.builder().name("Black Track Pant").price(899.0).category("Men's Clothing").imagePath("/images/Black_TrackPant.jpg").status("Active").build(),
            Product.builder().name("Formal Suit").price(5499.0).category("Men's Clothing").imagePath("/images/Men_FormalSuit.jpg").status("Active").build(),
            Product.builder().name("Black Formal Pant").price(1499.0).category("Men's Clothing").imagePath("/images/Black_FormalPant.jpg").status("Active").build(),
            Product.builder().name("White Tee").price(699.0).category("Men's Clothing").imagePath("/images/white_tee.jpg").status("Active").build(),
            Product.builder().name("Sherwani").price(7999.0).category("Men's Clothing").imagePath("/images/Men_Shervani.jpg").status("Active").build(),
            Product.builder().name("Black Party Wear").price(3499.0).category("Men's Clothing").imagePath("/images/Men_Black_PartyWear.jpg").status("Active").build(),
            Product.builder().name("White Pullover").price(1599.0).category("Men's Clothing").imagePath("/images/white_pullover.jpg").status("Active").build(),
            Product.builder().name("Blue Ethnic").price(1899.0).category("Men's Clothing").imagePath("/images/Men Blue Ethnic.jpg").status("Active").build(),
            Product.builder().name("Trekking Jacket").price(3299.0).category("Men's Clothing").imagePath("/images/Trekking_jacket.jpg").status("Active").build(),
            Product.builder().name("Jeans").price(1999.0).category("Men's Clothing").imagePath("/images/men_jeans.jpg").status("Active").build(),
            Product.builder().name("Leather Jacket").price(5999.0).category("Men's Clothing").imagePath("/images/leather jacket.jpg").status("Active").build(),
            Product.builder().name("Kurta").price(1299.0).category("Men's Clothing").imagePath("/images/men_kurta.jpg").status("Active").build(),
            Product.builder().name("Blue Formal Suit").price(5999.0).category("Men's Clothing").imagePath("/images/Men Blue Formal Suit.jpg").status("Active").build(),
            Product.builder().name("Blue Formal Shirt").price(1299.0).category("Men's Clothing").imagePath("/images/Men_Blue FormalShirt.jpg").status("Active").build(),
            Product.builder().name("Grey Shirt").price(1099.0).category("Men's Clothing").imagePath("/images/Grey Shirt.jpg").status("Active").build(),
            Product.builder().name("White Formal Shirt").price(1199.0).category("Men's Clothing").imagePath("/images/Men_White FormalShirt.jpg").status("Active").build(),
            Product.builder().name("Black T-Shirt").price(699.0).category("Men's Clothing").imagePath("/images/Black-Tshirt.jpg").status("Active").build(),
            Product.builder().name("Printed Casual Shirt").price(1099.0).category("Men's Clothing").imagePath("/images/Printed Casual Shirt.jpg").status("Active").build(),
            Product.builder().name("Pink Kurta").price(1499.0).category("Men's Clothing").imagePath("/images/Men_Pink_Kurta.jpg").status("Active").build(),
            Product.builder().name("Black Casual T-Shirt").price(799.0).category("Men's Clothing").imagePath("/images/Black Casual T-shirt.jpg").status("Active").build(),
            // KIDS
            Product.builder().name("Baby Woolen Cap").price(399.0).category("Kids").imagePath("/images/Baby_Woolen cap.jpg").status("Active").build(),
            Product.builder().name("Boy Party Suit").price(1899.0).category("Kids").imagePath("/images/Boy_PartySuit.jpg").status("Active").build(),
            Product.builder().name("Fairy Dress").price(999.0).category("Kids").imagePath("/images/Fairy_dress.jpg").status("Active").build(),
            Product.builder().name("Girls Sports Fit").price(849.0).category("Kids").imagePath("/images/GIrls_SportsFit.jpg").status("Active").build(),
            Product.builder().name("Kids Frock").price(799.0).category("Kids").imagePath("/images/kids_frock.jpg").status("Active").build(),
            Product.builder().name("Kids Green Pullover").price(699.0).category("Kids").imagePath("/images/Kids_Green_Pullover.jpg").status("Active").build(),
            Product.builder().name("Kids Scarf").price(299.0).category("Kids").imagePath("/images/Kids_Scarf.jpg").status("Active").build(),
            Product.builder().name("Kids Sweater").price(799.0).category("Kids").imagePath("/images/Kids_sweater.jpg").status("Active").build(),
            Product.builder().name("White Baby Suit").price(599.0).category("Kids").imagePath("/images/White_BabySuit.jpg").status("Active").build(),
            Product.builder().name("Brown Sweater").price(749.0).category("Kids").imagePath("/images/Brown Sweater.jpg").status("Active").build(),
            Product.builder().name("Kids Blue Tee").price(449.0).category("Kids").imagePath("/images/Kids_blueTee.jpg").status("Active").build(),
            Product.builder().name("Kids Pair Set").price(999.0).category("Kids").imagePath("/images/kids_pairset.jpg").status("Active").build(),
            Product.builder().name("Peach Frock").price(849.0).category("Kids").imagePath("/images/Peach_frock.jpg").status("Active").build(),
            // FOOTWEAR
            Product.builder().name("Crocs White").price(999.0).category("Footwear").imagePath("/images/Crocks-white.jpg").status("Active").build(),
            Product.builder().name("Grey Sports Shoes").price(1799.0).category("Footwear").imagePath("/images/Grey SportsShoes.jpg").status("Active").build(),
            Product.builder().name("Black Formal Shoes").price(2299.0).category("Footwear").imagePath("/images/Men_Black Formal Shoes.jpg").status("Active").build(),
            Product.builder().name("Neon Green Sport Shoes").price(1999.0).category("Footwear").imagePath("/images/Neon-Green SportShoes.jpg").status("Active").build(),
            Product.builder().name("White Formal Heels").price(1599.0).category("Footwear").imagePath("/images/White Formal Heels.jpg").status("Active").build(),
            Product.builder().name("White Shoes").price(1299.0).category("Footwear").imagePath("/images/White Shoes.jpg").status("Active").build(),
            Product.builder().name("Black Boot Heels").price(2499.0).category("Footwear").imagePath("/images/Women Black bootHeals.jpg").status("Active").build(),
            Product.builder().name("Black Heels").price(1899.0).category("Footwear").imagePath("/images/Women Black Heels.jpg").status("Active").build(),
            Product.builder().name("Coloured Shoes").price(1699.0).category("Footwear").imagePath("/images/Women Coloured Shoes.jpg").status("Active").build(),
            Product.builder().name("Golden Shoes").price(2199.0).category("Footwear").imagePath("/images/Women Golden shoes.jpg").status("Active").build(),
            Product.builder().name("Sparkle Heels").price(2399.0).category("Footwear").imagePath("/images/Women Sparkle Heels.jpg").status("Active").build(),
            Product.builder().name("White Gum Boots").price(1499.0).category("Footwear").imagePath("/images/Women White GumBoots.jpg").status("Active").build(),
            Product.builder().name("Brown Formal Shoes").price(2199.0).category("Footwear").imagePath("/images/Men Brown Formal Shoes.jpg").status("Active").build(),
            Product.builder().name("Partywear Heels").price(1999.0).category("Footwear").imagePath("/images/Partywear Heels.jpg").status("Active").build(),
            Product.builder().name("White Peach Shoes").price(1599.0).category("Footwear").imagePath("/images/White-Peach Shoes.jpg").status("Active").build(),
            Product.builder().name("Brown Sandals").price(1299.0).category("Footwear").imagePath("/images/Women Brown Sandals.jpg").status("Active").build(),
            Product.builder().name("Women Sandals").price(999.0).category("Footwear").imagePath("/images/Women Sandals.jpg").status("Active").build(),
            // ACCESSORIES
            Product.builder().name("Black Watch").price(2499.0).category("Accessories").imagePath("/images/Black Watch.jpg").status("Active").build(),
            Product.builder().name("Black Purse").price(1299.0).category("Accessories").imagePath("/images/Black_Purse.jpg").status("Active").build(),
            Product.builder().name("Golden Earrings").price(699.0).category("Accessories").imagePath("/images/Golden Earrings.jpg").status("Active").build(),
            Product.builder().name("Black Sunglasses").price(999.0).category("Accessories").imagePath("/images/Men Black Sunglasses.jpg").status("Active").build(),
            Product.builder().name("Blue Watch").price(2999.0).category("Accessories").imagePath("/images/Men Blue Watch.jpg").status("Active").build(),
            Product.builder().name("Brown Sunglasses").price(1199.0).category("Accessories").imagePath("/images/Men Brown Sunglasses.jpg").status("Active").build(),
            Product.builder().name("Golden Watch").price(3499.0).category("Accessories").imagePath("/images/Men Golden Watch.jpg").status("Active").build(),
            Product.builder().name("Men Watch").price(1999.0).category("Accessories").imagePath("/images/Men Watch.jpg").status("Active").build(),
            Product.builder().name("Pearl Gold Chain").price(1499.0).category("Accessories").imagePath("/images/Pearl-Gold Chain.jpg").status("Active").build(),
            Product.builder().name("Pink Purse").price(1099.0).category("Accessories").imagePath("/images/Pink Purse.jpg").status("Active").build(),
            Product.builder().name("Stone Earrings").price(599.0).category("Accessories").imagePath("/images/Stone Earrings.jpg").status("Active").build(),
            Product.builder().name("Stone Necklace").price(899.0).category("Accessories").imagePath("/images/Stone Necklace.jpg").status("Active").build(),
            Product.builder().name("Leaf Chain").price(799.0).category("Accessories").imagePath("/images/Women LeafChain.jpg").status("Active").build(),
            Product.builder().name("Women Sunglasses").price(1099.0).category("Accessories").imagePath("/images/Women Sunglasses.jpg").status("Active").build()
        );
        productRepository.saveAll(products);
        System.out.println("✅ Products seeded: " + products.size());
    }
}
