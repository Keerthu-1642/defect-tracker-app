package com.project.DefectApp.com.project.DefectApp;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;
@EnableMongoRepositories(basePackages = "defectRepository")
@SpringBootApplication
@ComponentScan(basePackages = {"com.project.DefectApp", "defectRepository"})
public class DefectAppApplication {

	public static void main(String[] args) {
		SpringApplication.run(DefectAppApplication.class, args);
	}

}
