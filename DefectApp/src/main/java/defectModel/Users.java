package defectModel;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection="Users")
public class Users {

	@Id
	private int id;
	private String username;
	private String paaword;
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public String getUserName() {
		return username;
	}
	public void setUserName(String userName) {
		this.username = userName;
	}
	public String getPaaword() {
		return paaword;
	}
	public void setPaaword(String paaword) {
		this.paaword = paaword;
	}
	public Users(int id, String userName, String paaword) {
		super();
		this.id = id;
		this.username = userName;
		this.paaword = paaword;
	}
	public Users() {
		super();
	}
	
}
