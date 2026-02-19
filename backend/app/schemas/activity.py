from datetime import datetime

from pydantic import BaseModel


class ActivityRead(BaseModel):
    id: str
    user_name: str = ""
    user_avatar: str = ""
    action: str
    target: str
    type: str
    created_at: datetime

    model_config = {"from_attributes": True}
