import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

public class BasicJDBCConnection {
	
	static final String URL = "jdbc:mysql://localhost:3306/college_database";
	static final String USER = "root";
	static final String PASSWORD = "abhigoud";
	
	public static void main(String[] args) {
		
		try {			
			Connection connection = DriverManager.getConnection(URL, USER, PASSWORD);
			System.out.println("Connection established successfully");
			
			Statement statement = connection.createStatement();
			ResultSet rs = statement.executeQuery("SELECT * FROM students");
			
			System.out.println("Students:");
			while(rs.next()) {
				System.out.println("ID: " + rs.getInt("student_id") + 
					" Name: " + rs.getString("name") + 
					" Age: " + rs.getInt("age"));
			}
			
			rs.close();
			statement.close();
			connection.close();
			
		}catch(Exception e) {
			System.out.println("Error: " + e.getMessage());
		}
	}	
}