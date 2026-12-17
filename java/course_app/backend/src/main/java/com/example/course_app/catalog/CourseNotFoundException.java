package com.example.course_app.catalog;

public class CourseNotFoundException extends RuntimeException {

	public CourseNotFoundException(Long courseId) {
		super("Course not found: " + courseId);
	}
}
