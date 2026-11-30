package com.yusay.api.presentation;

import com.yusay.api.application.MemberApplicationService;
import com.yusay.api.config.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.assertj.MockMvcTester;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;;

@WebMvcTest
@AutoConfigureMockMvc
@Import(SecurityConfig.class)
class MemberRestControllerTest {
    @Autowired
    private MockMvcTester mockMvcTester;

    @MockitoBean
    private MemberApplicationService memberApplicationService;

    @Test
    void givenRequestToMemberEndpoint_whenUserIsAuthenticated_thenReturns200() throws Exception {
        assertThat(mockMvcTester.get()
                .uri("/members")
                .with(jwt()))
                .hasStatusOk();
    }

    @Test
    void givenRequestToMemberEndpoint_whenUserIsNotAuthenticated_thenReturns401() throws Exception {
        assertThat(mockMvcTester.get()
                .uri("/members"))
                .hasStatus(401);
    }
}
