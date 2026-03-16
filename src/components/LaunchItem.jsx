import { HiCalendar } from "react-icons/hi";
import { Link } from "react-router-dom";
import { Box, Flex, Spacer, Text, Button, Image } from "@chakra-ui/react";
import dayjs from "dayjs";
import "dayjs/locale/es";

export function LaunchItem({ launch }) {

  // Extrae el nombre de la misión (si viene con formato "Rocket | Mission")
  const missionName = launch.name?.includes("|")
    ? launch.name.split("|")[1].trim()
    : launch.name;


  const launchYear = launch.net?.slice(0, 4);


  const isSuccess = launch.status?.id === 3;

  return (
    <Box bg="gray.100" p={4} m={4} borderRadius="lg">
      <Flex align="center">
        <Text fontSize="2xl">
          Mission <strong>{missionName}</strong> ({launchYear})
        </Text>

        <Spacer />

        <Box
          px={3}
          py={1}
          borderRadius="md"
          bg={isSuccess ? "green.100" : "red.100"}
        >
          {isSuccess ? "Success" : "Failure"}
        </Box>
      </Flex>

      <Flex align="center" mt={2}>
        <HiCalendar />

        <Text fontSize="sm" ml={2}>
          {dayjs(launch.net).locale("es").format("D MMMM, YYYY")}
        </Text>
      </Flex>

      {launch.image?.thumbnail_url && (
        <Image
          src={launch.image.thumbnail_url}
          alt={launch.name}
          mt={3}
          borderRadius="md"
        />
      )}

      <Link to={`/launch/${launch.id}`}>
        <Button mt={3} colorScheme="purple">
          More Details
        </Button>
      </Link>
    </Box>
  );
}