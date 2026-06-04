import java.util.Scanner;

public class PalindromeChecker {
	public static void main(String[] args) {
		Scanner sc = new Scanner(System.in);
		
		System.out.println("Enter a string: ");
		String input = sc.nextLine();
		
		String cleaned = input.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();
		String reversed = new StringBuilder(cleaned).reverse().toString();
		if(cleaned.equals(reversed)) {
			System.out.println("\"" + input + "\" is a Palindrome");
		}else {
			System.out.println("\"" + input + "\" is not a Palindrome");
		}
		
		sc.close();
	}
}