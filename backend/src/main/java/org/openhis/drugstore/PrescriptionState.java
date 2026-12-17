// Codex 辅助搭建，按验收清单 D5 把处方缴费、发药、退药和退费分开。
package org.openhis.drugstore;

public enum PrescriptionState {
    ISSUED, PAID, DISPENSED, RETURNED, REFUNDED;

    public boolean canMoveTo(PrescriptionState next) {
        return switch (this) {
            case ISSUED -> next == PAID;
            case PAID -> next == DISPENSED;
            case DISPENSED -> next == RETURNED;
            case RETURNED -> next == REFUNDED;
            case REFUNDED -> false;
        };
    }
}
