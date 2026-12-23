import {orderConstants} from '../_constants';

export function order(state: any = {}, action) {
    switch (action.type) {
        case orderConstants.GET_REQUEST:
            return {};
        case orderConstants.GET_SUCCESS:
            return action.order || action.product;
        case orderConstants.GET_FAILURE:
            return {};
        case orderConstants.GET_ALL_REQUEST:
            return {loading: true};
        case orderConstants.GET_ALL_SUCCESS:
            return {items: action.order || action.products};
        case orderConstants.GET_ALL_FAILURE:
            return {error: action.error};
        case orderConstants.DELETE_REQUEST:
            return {
                ...state,
                items: state.items.map(order =>
                  order.id === action.id
                    ? { ...order, deleting: true }
                    : order
                )
              };
        case orderConstants.DELETE_SUCCESS:
            return {items: state.items.filter(order => order.id !== action.id)};
        case orderConstants.DELETE_FAILURE:
            return {
                ...state,
                items: state.items.map(order => {
                    if (order.id === action.id) {
                        const { deleting, ...orderCopy } = order;
                        return { ...orderCopy, deleteError: action.error };
                    }
                    return order;
                })
              };
        default:
            return state
  }
}
