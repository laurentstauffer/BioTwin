package com.biotwin.service;

import com.biotwin.model.BiometricData;
import com.biotwin.websocket.DataWebSocketHandler;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Component;

import java.util.Random;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

@Component
public class DataSimulator {

    private final DataWebSocketHandler handler;
    private final ObjectMapper objectMapper;
    private final Random random;
    private final ScheduledExecutorService scheduler;

    public DataSimulator(DataWebSocketHandler handler) {
        this.handler = handler;
        this.objectMapper = new ObjectMapper();
        this.random = new Random();
        this.scheduler = Executors.newSingleThreadScheduledExecutor();
        start();
    }

    private void start() {
        scheduler.scheduleAtFixedRate(() -> {
            try {
                BiometricData data = generateData();
                String json = objectMapper.writeValueAsString(data);
                handler.broadcast(json);
                System.out.println("Broadcasted: " + json);
            } catch (JsonProcessingException e) {
                System.err.println("Error serializing data: " + e.getMessage());
            }
        }, 0, 2, TimeUnit.SECONDS);
        
        System.out.println("Data simulator started - broadcasting every 2 seconds");
    }

    private BiometricData generateData() {
        int bpm = 55 + random.nextInt(90); // BPM between 55 and 144
        double stress = random.nextDouble(); // Stress between 0 and 1
        double sleep = random.nextInt(101); // Sleep quality between 0 and 100
        
        return new BiometricData(bpm, stress, sleep);
    }

    public void stop() {
        scheduler.shutdown();
        System.out.println("Data simulator stopped");
    }
}
