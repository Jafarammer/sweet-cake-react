import React from "react";
import { useNavigate } from "react-router-dom";
import { Typography, Input, Button, Flex, Card, List, Avatar } from "antd";
import { FaRegBookmark } from "react-icons/fa";
import { GrLike } from "react-icons/gr";
import { BiDetail } from "react-icons/bi";
import { IoSearch } from "react-icons/io5";
import useProfile from "../../hooks/useProfile";
import useRecipe from "../../hooks/useRecipe";
import "./styles.scss";

const { Title, Text } = Typography;
const { Meta } = Card;

const Home = () => {
  const navigate = useNavigate();
  const { currentUser } = useProfile();
  const { myRecipe, allRecipe, onSearch } = useRecipe();

  return (
    <div className="home-page">
      <Title level={3}> Hi, {currentUser.name}</Title>
      <Flex align="center" justify="flex-end" gap={12}>
        <Input
          prefix={<IoSearch />}
          placeholder="Search..."
          className="input"
          onChange={(event) => onSearch(event.target.value)}
        />
        <Button
          variant="solid"
          color="primary"
          onClick={() => navigate("/addRecipe")}
        >
          + Add Recipe
        </Button>
      </Flex>

      <div className="content">
        {allRecipe.data?.map((item, index) => {
          const descLong = item.description.length > 65;
          return (
            <Card
              key={item.index}
              className="card"
              cover={
                <div className="card-cover">
                  <List itemLayout="horizontal" className="list">
                    <List.Item>
                      <List.Item.Meta
                        avatar={
                          <Avatar
                            src={item.user_photo}
                            className="avatar"
                            size={48}
                            style={{ fontSize: 20 }}
                          >
                            {item.user_name
                              ?.split(" ")
                              .filter(Boolean)
                              .slice(0, 2)
                              .map((word) => word.charAt(0).toUpperCase())
                              .join("")}
                          </Avatar>
                        }
                        title={item.user_name}
                        description={
                          descLong
                            ? item?.description.slice(0, 65) + "..."
                            : item.description
                        }
                      />
                    </List.Item>
                  </List>
                  <img
                    draggable={false}
                    alt={item.title_recipe}
                    src={item.photo}
                  />
                </div>
              }
              actions={[
                <GrLike key="liked" />,
                <BiDetail
                  key="detail"
                  onClick={() => navigate(`/detail/${item.id_recipe}`)}
                />,
                <FaRegBookmark key="saved" />,
              ]}
            >
              <Flex align="center" justify="space-between">
                <Meta title={item.title_recipe} />
                <Text strong type="secondary" className="text">
                  120 Liked
                </Text>
              </Flex>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
