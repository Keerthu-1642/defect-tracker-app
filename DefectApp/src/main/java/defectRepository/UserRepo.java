package defectRepository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import defectModel.Users;

public interface UserRepo extends MongoRepository<Users,String>{
Optional<Users> findByUsername(String username);
}
