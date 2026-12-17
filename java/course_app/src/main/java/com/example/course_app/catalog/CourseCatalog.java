package com.example.course_app.catalog;

import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

/** Public entry point of the catalog feature. */
@Service
public class CourseCatalog {

	private final CourseRepository courseRepository;

	public CourseCatalog(CourseRepository courseRepository) {
		this.courseRepository = courseRepository;
	}

	public Optional<Course> findById(Long courseId) {
		return courseRepository.findById(courseId);
	}

	/** All courses, ascending by id. */
	public List<Course> findAll() {
		return courseRepository.findAll(Sort.by("id"));
	}
}
