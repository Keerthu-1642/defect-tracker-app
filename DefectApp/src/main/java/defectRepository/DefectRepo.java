package defectRepository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import defectModel.Defects;

public interface DefectRepo extends MongoRepository<Defects,String>{
Optional<Defects> findByStatus(String Status);
Optional<Defects> findByPriority(String Prioritory);
}
