package com.biotwin.model;

import java.time.Instant;

public class BiometricData {
    
    private int bpm;
    private double stress;
    private double sleep;
    private String timestamp;

    public BiometricData() {
        this.timestamp = Instant.now().toString();
    }

    public BiometricData(int bpm, double stress, double sleep) {
        this.bpm = bpm;
        this.stress = stress;
        this.sleep = sleep;
        this.timestamp = Instant.now().toString();
    }

    // Getters and Setters
    public int getBpm() {
        return bpm;
    }

    public void setBpm(int bpm) {
        this.bpm = bpm;
    }

    public double getStress() {
        return stress;
    }

    public void setStress(double stress) {
        this.stress = stress;
    }

    public double getSleep() {
        return sleep;
    }

    public void setSleep(double sleep) {
        this.sleep = sleep;
    }

    public String getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(String timestamp) {
        this.timestamp = timestamp;
    }

    @Override
    public String toString() {
        return "BiometricData{" +
                "bpm=" + bpm +
                ", stress=" + stress +
                ", sleep=" + sleep +
                ", timestamp='" + timestamp + '\'' +
                '}';
    }
}
