package com.newslocal.backend.repository;

import com.newslocal.backend.model.Channels;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ChannelRepository extends JpaRepository<Channels, Long> {

    List<Channels> findByCountry(String country);

    List<Channels> findByLanguage(String language);

    List<Channels> findByStateProvince(String stateProvince);

    List<Channels> findByCountryAndLanguage(String country, String language);
}