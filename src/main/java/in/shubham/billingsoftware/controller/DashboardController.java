package in.shubham.billingsoftware.controller;

import in.shubham.billingsoftware.io.DashboardResponse;
import in.shubham.billingsoftware.io.OrderResponse;
import in.shubham.billingsoftware.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final OrderService orderService;

    @GetMapping
    public DashboardResponse getDashboardData() {
        LocalDate today = LocalDate.now();

        // ✅ Fetch today's sales and order count
        Double todaySale = orderService.sumSalesByDate(today);
        Long todayOrderCount = orderService.countByOrderDate(today);

        // ✅ Fetch 5 most recent orders
        Pageable pageable = PageRequest.of(0, 5);
        List<OrderResponse> recentOrders = orderService.findRecentOrder(pageable);

        // ✅ Return as DashboardResponse
        return new DashboardResponse(
                todaySale != null ? todaySale : 0.0,
                todayOrderCount != null ? todayOrderCount : 0,
                recentOrders
        );
    }
}
