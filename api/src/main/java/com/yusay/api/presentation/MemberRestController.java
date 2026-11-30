package com.yusay.api.presentation;

import com.yusay.api.application.MemberApplicationService;
import com.yusay.api.domain.entity.Member;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@Validated
@RestController
@RequestMapping("/members")
public class MemberRestController {
    private final MemberApplicationService memberApplicationService;

    public MemberRestController(MemberApplicationService memberApplicationService) {
        this.memberApplicationService = memberApplicationService;
    }

    @GetMapping
    public ResponseEntity<List<Member>> get() {
        List<Member> members = memberApplicationService.findAll();
        return ResponseEntity.ok(members);
    }
}
