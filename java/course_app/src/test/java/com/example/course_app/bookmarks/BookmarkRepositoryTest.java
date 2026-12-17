package com.example.course_app.bookmarks;

import static org.assertj.core.api.Assertions.assertThat;

import com.example.course_app.catalog.Course;
import com.example.course_app.catalog.CourseRepository;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.test.context.TestPropertySource;

/** Uses its own in-memory H2 database, not the file-based development database. */
@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@TestPropertySource(properties = {
		"spring.datasource.url=jdbc:h2:mem:bookmark_repository_test;DB_CLOSE_DELAY=-1",
		"spring.jpa.hibernate.ddl-auto=create-drop"
})
class BookmarkRepositoryTest {

	@Autowired
	private CourseRepository courseRepository;

	@Autowired
	private BookmarkRepository bookmarkRepository;

	@Autowired
	private EntityManager entityManager;

	@Test
	void reloadedBookmarkPointsToTheRightCourse() {
		Course course = new Course();
		course.setId(100L);
		course.setTitle("Test course");
		course.setDescription("Test description");
		Course savedCourse = courseRepository.save(course);

		Bookmark bookmark = new Bookmark();
		bookmark.setCourse(savedCourse);
		bookmarkRepository.save(bookmark);

		entityManager.flush();
		entityManager.clear();

		Bookmark reloaded = bookmarkRepository.findById(100L).orElseThrow();

		assertThat(reloaded.getCourse().getId()).isEqualTo(100L);
		assertThat(reloaded.getCourse().getTitle()).isEqualTo("Test course");
	}
}
