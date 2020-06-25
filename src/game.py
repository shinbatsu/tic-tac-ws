from typing import List, Tuple, Literal, NamedTuple
from starlette.websockets import WebSocket

from src.auth.models import User


class MoveGame(NamedTuple):
    state: Literal['X', 'O']
    message: str
    is_active: bool
    is_won: bool
    is_draw: bool
    player_won: str | None
    player_loss: str | None


class Player:
    def __init__(
            self, ws: WebSocket, state: Literal['X'] | Literal['O'] = 'X', username: str = None
    ) -> None:
        self.__ws = ws
        self.__state = state
        self.__username = username

    def check_ws(self, ws: WebSocket) -> bool:
        return ws == self.__ws

    @property
    def state(self) -> Literal['X'] | Literal['O']:
        return self.__state

    @property
    def ws(self) -> WebSocket:
        return self.__ws

    @property
    def username(self) -> str:
        return self.__username
