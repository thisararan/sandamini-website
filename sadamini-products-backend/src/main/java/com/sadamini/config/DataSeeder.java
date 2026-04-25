package com.sadamini.config;

import com.sadamini.common.IdSequenceService;
import com.sadamini.customer.Customer;
import com.sadamini.customer.CustomerRepository;
import com.sadamini.product.Product;
import com.sadamini.product.ProductRepository;
import com.sadamini.supplier.Supplier;
import com.sadamini.supplier.SupplierRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seed(ProductRepository productRepo,
                           SupplierRepository supplierRepo,
                           CustomerRepository customerRepo,
                           IdSequenceService ids) {
        return args -> {
            if (supplierRepo.count() == 0) {
                Supplier s1 = new Supplier();
                s1.setId(ids.nextId("SUP", 4));
                s1.setName("Green Farms");
                s1.setEmail("contact@greenfarms.lk");
                s1.setPhone("0112345678");
                s1.setAddress("Colombo");
                supplierRepo.save(s1);

                Supplier s2 = new Supplier();
                s2.setId(ids.nextId("SUP", 4));
                s2.setName("Fresh Produce Co.");
                s2.setEmail("info@freshproduce.lk");
                s2.setPhone("0771234567");
                s2.setAddress("Kandy");
                supplierRepo.save(s2);
            }

            if (customerRepo.count() == 0) {
                Customer c1 = new Customer();
                c1.setId(ids.nextId("CUST", 4));
                c1.setUsername("john123");
                c1.setName("John Silva");
                c1.setEmail("john@email.com");
                c1.setPhone1("0771112233");
                c1.setAddress("Galle");
                c1.setStatus("Active");
                customerRepo.save(c1);
            }

            if (productRepo.count() == 0) {
                Product p1 = new Product();
                p1.setId(ids.nextId("PROD", 4));
                p1.setName("Masala Peanut");
                p1.setCategory("Peanuts");
                p1.setPacketSize("100g");
                p1.setQuantity(50);
                p1.setPrice(150);
                p1.setDescription("Spicy masala coated peanuts");
                productRepo.save(p1);
            }
        };
    }
}
