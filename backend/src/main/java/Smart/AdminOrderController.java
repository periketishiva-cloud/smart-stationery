package Smart.Stationery.Backend;

import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "*")
public class AdminOrderController {

    private final JdbcTemplate jdbcTemplate;

    public AdminOrderController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // Get all orders with their items
    @GetMapping("/api/admin/orders")
    public List<Map<String, Object>> getOrders() {

        String sql = """
                SELECT
                    o.order_id,
                    o.customer_name,
                    o.mobile,
                    o.address,
                    o.total_amount,
                    o.order_date,
                    o.order_status,

                    oi.product_id,
                    oi.product_name,
                    oi.quantity,
                    oi.price,
                    oi.subtotal

                FROM orders o

                LEFT JOIN order_items oi
                ON o.order_id = oi.order_id

                ORDER BY o.order_id DESC
                """;

        return jdbcTemplate.queryForList(sql);
    }

    // Update order status
    @PutMapping("/api/admin/orders/{orderId}/status")
    public Map<String, Object> updateOrderStatus(
            @PathVariable int orderId,
            @RequestBody Map<String, String> request) {

        String status = request.get("status");

        String sql = """
                UPDATE orders
                SET order_status = ?
                WHERE order_id = ?
                """;

        jdbcTemplate.update(sql, status, orderId);

        return Map.of(
                "message", "Order status updated successfully",
                "orderId", orderId,
                "status", status
        );
    }
}