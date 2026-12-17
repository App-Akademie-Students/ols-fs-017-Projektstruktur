package com.example.course_app.bookmarks;

import com.example.course_app.catalog.CourseNotFoundException;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestController
@RequestMapping("/api/bookmarks")
public class BookmarkController {

	private final BookmarkService bookmarkService;

	public BookmarkController(BookmarkService bookmarkService) {
		this.bookmarkService = bookmarkService;
	}

	@GetMapping  //api/bookmarks
	public List<BookmarkDto> list() {
		return bookmarkService.listBookmarks().stream().map(BookmarkDto::from).toList();
	}

	@PutMapping("/{course_id}")
	public ResponseEntity<Void> add(@PathVariable("course_id") Long courseId) {
		bookmarkService.addBookmark(courseId);
		return ResponseEntity.noContent().build();
	}

	@ExceptionHandler(CourseNotFoundException.class)
	public ResponseEntity<Map<String, String>> courseNotFound() {
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("detail", "Kurs nicht gefunden"));
	}

	@ExceptionHandler(MethodArgumentTypeMismatchException.class)
	public ResponseEntity<Void> invalidCourseId() {
		return ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).build();
	}
}
