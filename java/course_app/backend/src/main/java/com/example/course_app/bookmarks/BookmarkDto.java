package com.example.course_app.bookmarks;

import com.fasterxml.jackson.annotation.JsonProperty;

public record BookmarkDto(@JsonProperty("course_id") Long courseId, String title) {

	static BookmarkDto from(Bookmark bookmark) {
		return new BookmarkDto(bookmark.getCourseId(), bookmark.getCourse().getTitle());
	}
}
