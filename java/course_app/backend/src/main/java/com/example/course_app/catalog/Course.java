package com.example.course_app.catalog;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "courses")

@Getter
@Setter
@NoArgsConstructor
public class Course {

	/** Assigned explicitly (sample data uses fixed ids), no generator. */
	@Id
	private Long id;

	@Column(nullable = false)
	private String title;

	@Column(nullable = false, length = 2000)
	private String description;
}
