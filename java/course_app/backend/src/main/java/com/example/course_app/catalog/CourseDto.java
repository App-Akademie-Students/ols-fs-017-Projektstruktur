package com.example.course_app.catalog;

public record CourseDto(Long id, String title, String description) {

	static CourseDto from(Course course) {
		return new CourseDto(course.getId(), course.getTitle(), course.getDescription());
	}
}
