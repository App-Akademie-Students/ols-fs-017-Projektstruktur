package com.example.course_app.bookmarks;

import com.example.course_app.catalog.Course;
import com.example.course_app.catalog.CourseCatalog;
import com.example.course_app.catalog.CourseNotFoundException;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BookmarkService {

	private final CourseCatalog courseCatalog;
	private final BookmarkRepository bookmarkRepository;

	public BookmarkService(CourseCatalog courseCatalog, BookmarkRepository bookmarkRepository) {
		this.courseCatalog = courseCatalog;
		this.bookmarkRepository = bookmarkRepository;
	}

	/** Bookmarks a course; returns the existing bookmark if there already is one. */
	@Transactional
	public Bookmark addBookmark(Long courseId) {
		Course course = courseCatalog.findById(courseId)
				.orElseThrow(() -> new CourseNotFoundException(courseId));
		return bookmarkRepository.findById(courseId).orElseGet(() -> {
			Bookmark bookmark = new Bookmark();
			bookmark.setCourse(course);
			return bookmarkRepository.save(bookmark);
		});
	}

	/** All bookmarks, ascending by course id. */
	@Transactional(readOnly = true)
	public List<Bookmark> listBookmarks() {
		return bookmarkRepository.findAll(Sort.by("courseId"));
	}
}
