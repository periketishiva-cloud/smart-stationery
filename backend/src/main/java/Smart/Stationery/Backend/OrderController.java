package Smart.Stationery.Backend;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "*")
public class OrderController {

    private final JdbcTemplate jdbcTemplate;

    public OrderController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @PostMapping("/api/orders")
    public Map<String, Object> createOrder(
            @RequestBody Map<String, Object> order) {

        // Get customer details
        String customerName = (String) order.get("customerName");
        String mobile = (String) order.get("mobile");
        String address = (String) order.get("address");

        Double totalAmount = Double.valueOf(
                order.get("totalAmount").toString()
        );

        // Get cart items
        List<Map<String, Object>> items =
                (List<Map<String, Object>>) order.get("items");

        // --------------------------------
        // 1. INSERT ORDER
        // --------------------------------

        String orderSql = """
                INSERT INTO orders
                (customer_name, mobile, address, total_amount)
                VALUES (?, ?, ?, ?)
                """;

        KeyHolder keyHolder = new GeneratedKeyHolder();

        jdbcTemplate.update(connection -> {

            PreparedStatement ps = connection.prepareStatement(
                    orderSql,
                    Statement.RETURN_GENERATED_KEYS
            );

            ps.setString(1, customerName);
            ps.setString(2, mobile);
            ps.setString(3, address);
            ps.setDouble(4, totalAmount);

            return ps;

        }, keyHolder);

        // Get generated order ID
        long orderId = keyHolder.getKey().longValue();

        // --------------------------------
        // 2. INSERT EACH CART ITEM
        // --------------------------------

        String itemSql = """
                INSERT INTO order_items
                (order_id, product_id, product_name, quantity, price, subtotal)
                VALUES (?, ?, ?, ?, ?, ?)
                """;

        for (Map<String, Object> item : items) {

            int productId = Integer.parseInt(
                    item.get("id").toString()
            );

            String productName = (String) item.get("name");

            int quantity = Integer.parseInt(
                    item.get("quantity").toString()
            );

            double price = Double.parseDouble(
                    item.get("price").toString()
            );

            double subtotal = price * quantity;

            jdbcTemplate.update(
                    itemSql,
                    orderId,
                    productId,
                    productName,
                    quantity,
                    price,
                    subtotal
            );
        }

        // --------------------------------
        // 3. SEND RESPONSE
        // --------------------------------

        return Map.of(
                "message", "Order placed successfully",
                "orderId", orderId,
                "customerName", customerName,
                "totalAmount", totalAmount
        );
    }
}