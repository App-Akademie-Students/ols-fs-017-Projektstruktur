package com.example.course_app.catalog;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

	private final CourseCatalog courseCatalog;

	public CourseController(CourseCatalog courseCatalog) {
		this.courseCatalog = courseCatalog;
	}

	@GetMapping
	public List<CourseDto> list() {
		return courseCatalog.findAll().stream().map(CourseDto::from).toList();
	}
}
