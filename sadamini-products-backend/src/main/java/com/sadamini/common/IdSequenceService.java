package com.sadamini.common;

import jakarta.persistence.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class IdSequenceService {

    @Entity
    @Table(name = "id_sequences")
    public static class IdSequence {
        @Id
        private String prefix; // e.g., "CUST", "ORD", "RET", "PROD", "SUP"
        private long nextVal;

        public IdSequence() {}
        public IdSequence(String prefix, long nextVal) { this.prefix = prefix; this.nextVal = nextVal; }

        public String getPrefix() { return prefix; }
        public long getNextVal() { return nextVal; }
        public void setNextVal(long nextVal) { this.nextVal = nextVal; }
    }

    @PersistenceContext
    private EntityManager em;

    @Transactional
    public String nextId(String prefix, int pad) {
        IdSequence seq = em.find(IdSequence.class, prefix, LockModeType.PESSIMISTIC_WRITE);
        if (seq == null) {
            seq = new IdSequence(prefix, 1);
            em.persist(seq);
        }
        long val = seq.getNextVal();
        seq.setNextVal(val + 1);
        em.merge(seq);

        return prefix + "-" + String.format("%0" + pad + "d", val);
    }
}
