package com.yusay.api.domain.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record Member(
        // TODO: 暫定ルール、個人情報として変更処理などを試したいときにちゃんとルールを決める
        String id,
        @Size(max = 254)
        String email,
        @Size(max = 20)
        String familyName,
        @Size(max = 20)
        String givenName,
        @JsonFormat(pattern = "yyyy-MM-dd")
        LocalDate birthDate
) {
}
