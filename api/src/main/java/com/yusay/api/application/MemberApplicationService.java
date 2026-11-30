package com.yusay.api.application;

import com.yusay.api.domain.entity.Member;
import jakarta.annotation.security.PermitAll;
import org.springframework.security.authorization.method.AuthorizeReturnObject;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@PermitAll
public class MemberApplicationService {

    // keycloakの挙動を試すためのダミー実装
    // もう少し認証済みユーザーに応じた取得・認可を試したいときにちゃんと実装する
    @AuthorizeReturnObject
    public List<Member> list() {
        return List.of(
                new Member("e02826e1-7278-265d-b2c0-680bdf7cc82b",
                        "user01@example.com",
                        "山田",
                        "太郎",
                        LocalDate.parse("1990-01-01")),
                new Member("ec4e0188-fb9b-9fc8-edf0-1acaa2792492",
                        "user02@example.com",
                        "佐藤",
                        "花子",
                        LocalDate.parse("1995-05-05")),
                new Member("9412b6f1-920d-2063-6511-f3d9d62d2db1",
                        "user03@example.com",
                        "鈴木",
                        "次郎",
                        LocalDate.parse("1985-12-12"))
        );
    }
}
