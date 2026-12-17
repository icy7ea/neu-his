// Codex 辅助生成，覆盖付费后发药、退药后退款以及禁止重复操作。
package org.openhis.drugstore;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.openhis.drugstore.PrescriptionState.*;

class PrescriptionStateTest {
    @Test
    void permitsOnlyTheNextStep() {
        assertThat(ISSUED.canMoveTo(PAID)).isTrue();
        assertThat(PAID.canMoveTo(DISPENSED)).isTrue();
        assertThat(DISPENSED.canMoveTo(RETURNED)).isTrue();
        assertThat(RETURNED.canMoveTo(REFUNDED)).isTrue();
    }

    @Test
    void preventsSkippingPaymentOrReturnAndDoubleDispensing() {
        assertThat(ISSUED.canMoveTo(DISPENSED)).isFalse();
        assertThat(DISPENSED.canMoveTo(DISPENSED)).isFalse();
        assertThat(DISPENSED.canMoveTo(REFUNDED)).isFalse();
        assertThat(REFUNDED.canMoveTo(DISPENSED)).isFalse();
    }
}
