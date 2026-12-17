package com.example.course_app.api;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.example.course_app.bookmarks.BookmarkRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

/** HTTP integration tests against an in-memory H2 database (seeded by data.sql). */
@SpringBootTest
@AutoConfigureMockMvc
@TestPropertySource(properties = {
		"spring.datasource.url=jdbc:h2:mem:api_contract_test;DB_CLOSE_DELAY=-1",
		"spring.jpa.hibernate.ddl-auto=create-drop"
})
class ApiContractTest {

	@Autowired
	private MockMvc mockMvc;

	@Autowired
	private BookmarkRepository bookmarkRepository;

	@BeforeEach
	void cleanBookmarks() {
		bookmarkRepository.deleteAll();
	}

	@Test
	void coursesAreSortedByIdWithContractFields() throws Exception {
		mockMvc.perform(get("/api/courses"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(3))
				.andExpect(jsonPath("$[0].id").value(1))
				.andExpect(jsonPath("$[1].id").value(2))
				.andExpect(jsonPath("$[2].id").value(3))
				.andExpect(jsonPath("$[0].title").value("Python Grundlagen"))
				.andExpect(jsonPath("$[0].description").isString());
	}

	@Test
	void bookmarksAreEmptyArrayInitially() throws Exception {
		mockMvc.perform(get("/api/bookmarks"))
				.andExpect(status().isOk())
				.andExpect(content().json("[]"));
	}

	@Test
	void putThenGetShowsBookmarkSortedByCourseId() throws Exception {
		mockMvc.perform(put("/api/bookmarks/3")).andExpect(status().isNoContent())
				.andExpect(content().string(""));
		mockMvc.perform(put("/api/bookmarks/2")).andExpect(status().isNoContent());

		mockMvc.perform(get("/api/bookmarks"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(2))
				.andExpect(jsonPath("$[0].course_id").value(2))
				.andExpect(jsonPath("$[0].title").value("Web-APIs mit FastAPI"))
				.andExpect(jsonPath("$[1].course_id").value(3))
				.andExpect(jsonPath("$[0].courseId").doesNotExist());
	}

	@Test
	void secondPutCreatesNoSecondEntry() throws Exception {
		mockMvc.perform(put("/api/bookmarks/1")).andExpect(status().isNoContent());
		mockMvc.perform(put("/api/bookmarks/1")).andExpect(status().isNoContent());

		mockMvc.perform(get("/api/bookmarks"))
				.andExpect(jsonPath("$.length()").value(1));
	}

	@Test
	void unknownCourseReturns404AndStoresNothing() throws Exception {
		mockMvc.perform(put("/api/bookmarks/999"))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.detail").value("Kurs nicht gefunden"));

		mockMvc.perform(get("/api/bookmarks")).andExpect(content().json("[]"));
	}

	@Test
	void nonIntegerCourseIdReturns422() throws Exception {
		mockMvc.perform(put("/api/bookmarks/abc")).andExpect(status().isUnprocessableEntity());
	}
}
