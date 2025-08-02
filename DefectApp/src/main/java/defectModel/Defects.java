package defectModel;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection="Users")
public class Defects{
	
	@Id
	private String id;
    private String Category;
    private String Description;
    private String Priority;  
    private String Status;
	public String getId() {
		return id;
	}
	public void setId(String id) {
		this.id = id;
	}
	public String getCategory() {
		return Category;
	}
	public void setCategory(String category) {
		Category = category;
	}
	public String getDescription() {
		return Description;
	}
	public void setDescription(String description) {
		Description = description;
	}
	public String getPriority() {
		return Priority;
	}
	public void setPriority(String priority) {
		Priority = priority;
	}
	public String getStatus() {
		return Status;
	}
	public void setStatus(String status) {
		Status = status;
	}
	public Defects(String id, String category, String description, String priority, String status) {
		super();
		this.id = id;
		Category = category;
		Description = description;
		Priority = priority;
		Status = status;
	}
	public Defects() {
		super();
	}  
    
}