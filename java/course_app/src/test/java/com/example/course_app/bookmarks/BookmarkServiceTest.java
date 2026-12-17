package com.example.course_app.bookmarks;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.example.course_app.catalog.Course;
import com.example.course_app.catalog.CourseCatalog;
import com.example.course_app.catalog.CourseNotFoundException;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class BookmarkServiceTest {

	@Mock
	private CourseCatalog courseCatalog;

	@Mock
	private BookmarkRepository bookmarkRepository;

	@InjectMocks
	private BookmarkService bookmarkService;

	private Course course(Long id) {
		Course course = new Course();
		course.setId(id);
		course.setTitle("Title");
		course.setDescription("Description");
		return course;
	}

	@Test
	void unknownCourseThrowsAndDoesNotSave() {
		when(courseCatalog.findById(99L)).thenReturn(Optional.empty());

		assertThatThrownBy(() -> bookmarkService.addBookmark(99L))
				.isInstanceOf(CourseNotFoundException.class);

		verify(bookmarkRepository, never()).save(any());
	}

	@Test
	void newBookmarkIsSaved() {
		Course course = course(1L);
		when(courseCatalog.findById(1L)).thenReturn(Optional.of(course));
		when(bookmarkRepository.findById(1L)).thenReturn(Optional.empty());
		when(bookmarkRepository.save(any(Bookmark.class))).thenAnswer(i -> i.getArgument(0));

		Bookmark result = bookmarkService.addBookmark(1L);

		assertThat(result.getCourse()).isSameAs(course);
		verify(bookmarkRepository).save(any(Bookmark.class));
	}

	@Test
	void existingBookmarkIsReturnedWithoutSaving() {
		Bookmark existing = new Bookmark();
		existing.setCourse(course(1L));
		when(courseCatalog.findById(1L)).thenReturn(Optional.of(existing.getCourse()));
		when(bookmarkRepository.findById(1L)).thenReturn(Optional.of(existing));

		Bookmark result = bookmarkService.addBookmark(1L);

		assertThat(result).isSameAs(existing);
		verify(bookmarkRepository, never()).save(any());
	}
}
