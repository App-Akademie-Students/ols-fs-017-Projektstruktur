package com.example.course_app.bookmarks;

import com.example.course_app.catalog.Course;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.MapsId;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** A course is bookmarked at most once: course_id is primary key and foreign key. */
@Entity
@Table(name = "bookmarks")
@Getter
@Setter
@NoArgsConstructor
public class Bookmark {

	@Id
	@Column(name = "course_id")
	private Long courseId;

	@OneToOne(optional = false)
	@MapsId
	@JoinColumn(name = "course_id")
	private Course course;
}
