package defectController;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import defectModel.Defects;
import defectRepository.DefectRepo;

@RestController
@RequestMapping("/api/Defects")
public class DefectController {

	@Autowired
	private DefectRepo defect;
	
	  @GetMapping("/")
	    public String home() {
	        return "Hello from Spring Boot!";
	    }
	
	@GetMapping
	public List<Defects> getAllDefects(){
		return defect.findAll();
	}
	
	@PostMapping
	public Defects addDefect(@RequestBody Defects def) {
		return defect.save(def);
	}
	@PutMapping("/{id}")
	public Defects updateDefect(@PathVariable String id,@RequestBody Defects def) {
		def.setId(id);
		return defect.save(def);
	}
	
	@DeleteMapping("/{id}")
	public void deleteDefect(@PathVariable String id) {
		 defect.deleteById(id);
	}
}
